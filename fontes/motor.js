'use strict';
// ===== MOTOR DE DESENHO: tudo depende só do tempo t, então prévia e MP4 saem iguais =====
const TINTA='#1d2433';
const lerp=(a,b,k)=>a+(b-a)*k, lim=(v,a,b)=>Math.min(b,Math.max(a,v)), suave=k=>k*k*(3-2*k);
const azar=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const S=Math.sin,PI2=Math.PI*2;
// nome: [rótulo, duração padrão, emoção, segura a pose no fim]
const ACOES={parado:['Parar',1.5],andar:['Andar',2],correr:['Correr',1.2],entrar:['Entrar',1.8],sair:['Sair',1.8],pular:['Pular',.9,'feliz'],mortal:['Mortal',1.2,'feliz'],acenar:['Acenar',1.6,'feliz'],dancar:['Dançar',3,'feliz'],comemorar:['Comemorar',1.8,'feliz'],socar:['Socar',.8,'bravo'],chutar:['Chutar',.9,'bravo'],cair:['Cair',1,'surpreso',1],sentar:['Sentar',1,null,1],dormir:['Dormir',3,'dormindo',1],pensar:['Pensar',2],apontar:['Apontar',1.6],rir:['Rir',1.8,'feliz'],chorar:['Chorar',2.4,'triste'],assustar:['Assustar',1.2,'surpreso'],bravo:['Zangar',1.6,'bravo'],aplaudir:['Aplaudir',1.8,'feliz']};
const MOVE={andar:1,correr:1,entrar:1,sair:1};
const EMOCOES=['neutro','feliz','triste','bravo','surpreso'];
const ACESS=['nenhum','boné','chapéu','coroa','óculos','cabelo curto','cabelo longo','laço','capa','gravata'];
// ângulos em graus: 0 = para baixo, positivo = para a frente
const BASE={up:0,rot:0,lean:0,cab:0,bE:-9,aE:8,bD:9,aD:10,pE:-7,cE:0,pD:7,cD:0};
const passo=(f,A,K,B,C)=>({pE:A*S(f),cE:-K*Math.max(0,Math.cos(f))-5,pD:-A*S(f),cD:-K*Math.max(0,-Math.cos(f))-5,bE:-B*S(f),aE:C,bD:B*S(f),aD:C});
const POSE={
 parado:(p,s)=>({lean:S(s*2)*.8}),
 andar:(p,s,d)=>({...passo(d/80*PI2,27,40,26,14),lean:3}),
 correr:(p,s,d)=>({...passo(d/125*PI2,46,85,52,82),lean:14,up:Math.abs(S(d/125*PI2))*5}),
 pular:p=>{const a=lim((p-.22)/.58,0,1),ar=a>0&&a<1,k=p<.22?p/.22:p>.8?(1-p)/.2:0;return ar?{up:180*a*(1-a),bE:140,bD:150,pE:-18,cE:-35,pD:30,cD:-45}:{pE:38*k,cE:-76*k,pD:44*k,cD:-80*k,lean:22*k,bE:-45*k,bD:-40*k}},
 mortal:p=>{const a=lim((p-.15)/.65,0,1);return a>0&&a<1?{up:230*a*(1-a),rot:360*suave(a),pE:80,cE:-110,pD:85,cD:-110,bE:50,bD:55,aE:60,aD:60}:{pE:25,cE:-50,pD:30,cD:-55,lean:12,bE:-30,bD:-30}},
 acenar:(p,s)=>({bD:-152,aD:-14-26*S(s*11),cab:4}),
 dancar:(p,s)=>{const f=s*7;return{lean:9*S(f),up:0,bE:-70+50*S(f),aE:-60,bD:70+50*S(f),aD:60,pE:-16-10*S(f),cE:-14+10*S(f),pD:16-10*S(f),cD:-14-10*S(f),cab:8*S(f)}},
 comemorar:(p,s)=>({bE:-150+12*S(s*14),aE:-10,bD:150+12*S(s*14),aD:10,up:9*Math.abs(S(s*8)),cab:-6}),
 socar:p=>{const k=p<.35?-p/.35:p<.5?(p-.35)/.15*2-1:1;return{lean:10*k+4,bD:k<0?-40*-k+20:lerp(20,92,k),aD:k<0?110:lerp(110,0,k),bE:35,aE:105,pE:-24,cE:-6,pD:24,cD:-14}},
 chutar:p=>{const k=p<.35?-p/.35:lim((p-.35)/.15*2-1,-1,1)*(p>.75?(1-p)/.25:1);return{lean:-12*k,pD:k<0?28*k:95*k,cD:k<0?70*k:-5,pE:-6,cE:-8,bE:-40,aE:30,bD:-30,aD:40}},
 cair:p=>{const k=Math.min(1,p*1.6)**2;return{rot:-90*k,bE:lerp(-60,-150,k),bD:lerp(80,160,k),pE:lerp(0,14,k),pD:lerp(30,34,k),cD:-30*k,up:p<.62?0:4*Math.max(0,S((p-.62)*16))*(1-p)}},
 sentar:()=>({pE:84,cE:-84,pD:90,cD:-90,bE:32,aE:42,bD:36,aD:42,lean:-2}),
 dormir:(p,s)=>({rot:-90,bE:10,bD:20,aD:60,pE:10,cE:-20,pD:22,cD:-34,cab:S(s*1.6)*3}),
 pensar:(p,s)=>({bD:42,aD:118,bE:26,aE:74,cab:7+2*S(s*2)}),
 apontar:()=>({bD:92,aD:0,lean:3}),
 rir:(p,s)=>({lean:-7+5*S(s*16),bE:34,aE:74,bD:38,aD:76,cab:-9,up:0}),
 chorar:(p,s)=>({lean:12+2*S(s*9),bE:60,aE:112,bD:64,aD:112,cab:15}),
 assustar:(p,s)=>({up:p<.3?80*p*(.3-p)*4:0,lean:-11,bE:-100+3*S(s*40),aE:-40,bD:100+3*S(s*40),aD:40,pE:-20,pD:18}),
 bravo:(p,s)=>({bE:-34,aE:70,bD:-30,aD:76,lean:5,cab:4+2*S(s*18),pD:12+5*Math.max(0,S(s*12))}),
 aplaudir:(p,s)=>({bE:58,aE:32+14*S(s*18),bD:62,aD:28-14*S(s*18)})};
POSE.entrar=POSE.sair=POSE.andar;
const pose=(n,p,s,d)=>({...BASE,...(POSE[n]||POSE.parado)(p,s,d)});
const mistura=(a,b,k)=>{const o={};for(const q in BASE)o[q]=lerp(a[q],b[q],k);return o};

// ===== PEÇAS DE CENÁRIO (unidade: um boneco tem 100 de altura; y cresce para cima; '@' = cor da peça) =====
const PECAS=(()=>{const R=(x,y,l,a,cor,r)=>({f:'ret',x,y,l,a,cor,r}),C=(x,y,r,cor)=>({f:'circ',x,y,r,cor}),P=(cor,...pontos)=>({f:'poli',pontos,cor}),L=(cor,esp,...pontos)=>({f:'linha',pontos,cor,esp}),T=(x,y,tam,cor)=>({f:'texto',x,y,tam,cor,txt:'@'});
return{
 arvore:['#3f9b57',[R(-8,0,16,92,'#8a5a3a'),C(-30,95,32,'@'),C(30,95,32,'@'),C(0,125,38,'@')]],
 pinheiro:['#2c7a56',[R(-7,0,14,30,'#7a4f34'),P('@',[-48,25],[48,25],[0,90]),P('@',[-38,65],[38,65],[0,125]),P('@',[-27,102],[27,102],[0,158])]],
 coqueiro:['#2f9a4f',[P('#a9774a',[-9,0],[9,0],[24,140],[14,142]),P('@',[18,142],[-50,150],[-68,112],[-30,136]),P('@',[18,142],[84,152],[104,116],[64,136]),P('@',[18,142],[-24,186],[-56,172],[-14,164]),P('@',[18,142],[54,188],[88,176],[44,164]),C(10,138,7,'#7a4f34'),C(26,136,7,'#7a4f34')]],
 arbusto:['#4fae5f',[C(-22,14,18,'@'),C(22,14,18,'@'),C(0,22,24,'@')]],
 flor:['#e8476a',[L('#2f8a4a',4,[0,0],[0,24]),C(-7,28,7,'@'),C(7,28,7,'@'),C(0,35,7,'@'),C(0,21,7,'@'),C(0,28,5,'#ffd23f')]],
 pedra:['#9aa3ad',[P('@',[-32,0],[-26,24],[-4,34],[20,26],[32,0])]],
 cerca:['#f0e4cf',[R(-60,22,120,7,'@'),R(-60,44,120,7,'@'),...[-54,-26,2,30].map(x=>R(x,0,13,62,'@',4))]],
 casa:['#f2b66d',[R(-80,0,160,105,'@'),P('#b5473c',[-98,105],[98,105],[0,175]),R(-18,0,36,64,'#7a4f34',3),C(11,32,3,'#ffd23f'),R(-64,48,32,32,'#bfe3f5',2),R(34,48,32,32,'#bfe3f5',2)]],
 predio:['#8d9bb8',[R(-55,0,110,250,'@'),...[0,1,2,3,4,5].flatMap(i=>[-40,-10,20].map(x=>R(x,45+i*33,20,20,(i*3+x)%4?'#ffe9a0':'#5f6d8c'))),R(-14,0,28,34,'#4a546e')]],
 castelo:['#b8bfca',[R(-90,0,180,110,'@'),R(-112,0,46,165,'@'),R(66,0,46,165,'@'),P('#7a4fc0',[-120,165],[-58,165],[-89,220]),P('#7a4fc0',[58,165],[120,165],[89,220]),R(-20,0,40,62,'#7a4f34',18)]],
 poste:['#465066',[R(-4,0,8,150,'@'),R(-4,146,34,6,'@'),{...C(28,140,30,'#ffe58a55'),sb:1},C(28,140,9,'#fff3b8')]],
 banco:['#b07a48',[R(-42,24,84,8,'@',2),R(-42,42,84,8,'@',2),R(-36,0,6,46,'#465066'),R(30,0,6,46,'#465066')]],
 barraca:['#e5533d',[R(-62,0,124,48,'#f3d9a8',2),R(-62,48,5,66,'#8a5a3a'),R(57,48,5,66,'#8a5a3a'),...[0,1,2,3,4,5].map(i=>P(i%2?'#fff':'@',[-75+i*25,104],[-50+i*25,104],[-40+i*20,134],[-60+i*20,134])),R(-44,10,88,26,'#fff',3),T(0,23,18,TINTA)]],
 carro:['#e5533d',[P('@',[-78,14],[-78,40],[-44,46],[-28,70],[28,70],[46,46],[78,40],[78,14]),P('#bfe3f5',[-36,46],[-24,64],[-2,64],[-2,46]),P('#bfe3f5',[4,46],[4,64],[25,64],[37,46]),C(-46,14,15,'#2a3040'),C(46,14,15,'#2a3040'),C(-46,14,6,'#cfd6de'),C(46,14,6,'#cfd6de'),C(74,34,4,'#ffe58a')]],
 placa:['#c99257',[R(-4,0,8,52,'#8a5a3a'),R(-48,50,96,38,'@',4),T(0,69,18,TINTA)]],
 fogueira:['#ff8a2a',[L('#7a4f34',9,[-26,4],[22,12]),L('#7a4f34',9,[26,4],[-22,12]),P('@',[-20,10],[-15,38],[-6,28],[0,60],[9,30],[17,40],[20,10]),P('#ffe05a',[-10,10],[-4,26],[1,38],[7,24],[10,10])]],
 mesa:['#b07a48',[R(-52,44,104,8,'@',2),R(-44,0,8,44,'@'),R(36,0,8,44,'@')]],
 cadeira:['#c98a50',[R(-20,24,40,7,'@'),R(-20,0,6,86,'@'),R(14,0,6,24,'@'),R(-20,58,22,22,'@',3)]],
 sofa:['#4d7fc4',[R(-72,8,144,62,'@',12),R(-60,8,120,32,'#ffffff40',6),R(-82,4,24,46,'@',10),R(58,4,24,46,'@',10)]],
 cama:['#5b7fd0',[R(-90,0,10,66,'#8a5a3a',2),R(80,0,10,38,'#8a5a3a',2),R(-80,12,160,22,'#fff',5),R(-34,14,114,28,'@',7),R(-76,32,38,16,'#fff',7)]],
 estante:['#a8703f',[R(-42,0,84,140,'@',2),...[8,50,92].map(y=>R(-35,y,70,36,'#6e4526')),...[0,1,2,3,4,5,6,7,8].map(i=>R(-32+(i%5)*12+(i>4?4:0),i<5?50:92,9,24+(i*7)%9,['#e5533d','#ffd23f','#3f9b57','#5b7fd0'][i%4]))]],
 tv:['#2a3040',[R(-40,0,80,24,'#a8703f',2),R(-44,28,88,54,'@',4),R(-38,34,76,42,'#7fc4e8',2)]],
 computador:['#2a3040',[R(-30,14,60,40,'@',4),R(-25,19,50,30,'#7fc4e8',1),R(-4,4,8,12,'@'),R(-16,0,32,5,'@')]],
 janela:['#ffffff',[R(-34,0,68,66,'@',3),R(-28,6,25,54,'#a9daf2'),R(3,6,25,54,'#a9daf2')]],
 porta:['#a8703f',[R(-30,0,60,122,'@',3),R(-20,64,40,46,'#ffffff30',2),R(-20,12,40,42,'#ffffff30',2),C(20,58,4,'#ffd23f')]],
 quadro:['#ffd23f',[R(-32,0,64,46,'@',2),R(-26,6,52,34,'#bfe3f5'),P('#3f9b57',[-26,6],[-6,28],[8,14],[16,22],[26,6])]],
 lousa:['#2f6b52',[R(-95,0,190,88,'#a8703f',3),R(-88,7,176,74,'@'),T(0,44,22,'#ffffff')]],
 abajur:['#ffd77a',[R(-3,0,6,86,'#465066'),R(-16,0,32,5,'#465066'),{...C(0,96,42,'#ffe58a38'),sb:1},P('@',[-24,82],[24,82],[14,114],[-14,114])]],
 guardasol:['#e5533d',[R(-3,0,6,118,'#f3f3f3'),P('@',[-68,104],[-52,126],[-24,140],[0,144],[24,140],[52,126],[68,104]),P('#fff',[-24,104],[-13,140],[13,140],[24,104])]],
 barco:['#c0563f',[P('@',[-62,22],[-46,0],[46,0],[62,22]),R(-3,22,6,88,'#7a4f34'),P('#fff',[5,30],[5,106],[52,36])]],
 foguete:['#f2f4f7',[P('#e5533d',[-24,20],[-46,0],[-22,54]),P('#e5533d',[24,20],[46,0],[22,54]),P('@',[-24,18],[-26,90],[0,150],[26,90],[24,18]),C(0,88,12,'#7fc4e8')]],
 bola:['#ffffff',[C(0,13,13,'@'),C(0,13,5,TINTA)]],
 bandeira:['#e5533d',[R(-3,0,6,126,'#cfd6de'),P('@',[3,124],[62,108],[3,86])]],
 lua:['#fff3c4',[C(0,30,30,'@'),C(-9,38,6,'#e6d79a'),C(10,22,8,'#e6d79a')]],
 bolo:['#f7b6cb',[R(-28,0,56,24,'@',4),R(-20,24,40,16,'#fff',4),R(-2,40,4,12,'#5b7fd0'),C(0,56,4,'#ff8a2a')]],
 caixa:['#c99257',[R(-24,0,48,42,'@',2),R(-5,0,10,42,'#ead2a8')]]}})();
const CEUS={dia:['#8fd0f2','#dff3fb'],tarde:['#f58a5a','#ffd9a0'],amanhecer:['#a9a4e0','#ffd3c4'],noite:['#131b3f','#38457f'],espaco:['#090b1e','#231a45'],nublado:['#a3b0bd','#dbe2e8']};
const CHAOS={grama:'#7cc36a',areia:'#f0d79c',pedra:'#b3bac4',piso:'#c99560',neve:'#f2f7fb',rua:'#5d6675',terra:'#b98a5e',lua:'#a5a6b5'};
const FUNDOS=['nada','montanhas','cidade','mar','floresta','parede'];
const CLIMAS=['limpo','nuvens','chuva','neve'];
const q=(tipo,x,y=0,escala=1,cor,texto)=>({tipo,x,y,escala,cor,texto});
const PRESETS={
 campo:{ceu:'dia',chao:'grama',fundo:'montanhas',clima:'nuvens',pecas:[q('arvore',12),q('cerca',80,0,.9),q('flor',34),q('flor',92),q('arbusto',64)]},
 praia:{ceu:'dia',chao:'areia',fundo:'mar',clima:'nuvens',pecas:[q('coqueiro',10),q('guardasol',84),q('bola',72)]},
 cidade:{ceu:'dia',chao:'rua',fundo:'cidade',clima:'nuvens',pecas:[q('predio',11),q('predio',90,0,.85,'#c79a86'),q('poste',30),q('carro',70,0,.85)]},
 floresta:{ceu:'dia',chao:'grama',fundo:'floresta',clima:'limpo',pecas:[q('pinheiro',9,0,1.2),q('arvore',90,0,1.15),q('pedra',74),q('arbusto',28)]},
 praca:{ceu:'dia',chao:'pedra',fundo:'floresta',clima:'nuvens',pecas:[q('banco',22),q('arvore',8),q('poste',74),q('arvore',93)]},
 sala:{ceu:'dia',chao:'piso',fundo:'parede',clima:'limpo',corParede:'#f3dfc3',pecas:[q('sofa',22),q('quadro',22,118),q('abajur',42),q('tv',84),q('janela',62,72)]},
 quarto:{ceu:'dia',chao:'piso',fundo:'parede',clima:'limpo',corParede:'#cfdcf0',pecas:[q('cama',22),q('janela',50,74),q('estante',86)]},
 escola:{ceu:'dia',chao:'piso',fundo:'parede',clima:'limpo',corParede:'#e9efdc',pecas:[q('lousa',50,84,1.1,null,'2 + 2 = 4'),q('mesa',84),q('computador',84,52),q('estante',9)]},
 neve:{ceu:'nublado',chao:'neve',fundo:'montanhas',clima:'neve',pecas:[q('pinheiro',10),q('pinheiro',88,0,1.2),q('casa',68,0,.8)]},
 castelo:{ceu:'tarde',chao:'grama',fundo:'montanhas',clima:'nuvens',pecas:[q('castelo',76),q('pinheiro',10),q('bandeira',26)]},
 espaco:{ceu:'espaco',chao:'lua',fundo:'nada',clima:'limpo',pecas:[q('foguete',82),q('pedra',16),q('bandeira',28,0,.7)]},
 vazio:{ceu:'dia',chao:'grama',fundo:'nada',clima:'limpo',pecas:[]}};
const NOMEPRE={campo:'Campo',praia:'Praia',cidade:'Cidade',floresta:'Floresta',praca:'Praça',sala:'Sala',quarto:'Quarto',escola:'Escola',neve:'Neve',castelo:'Castelo',espaco:'Espaço',vazio:'Vazio'};

function forma(g,o,cor,texto){ // desenha uma forma do vocabulário
 const c=o.cor==='@'||!o.cor?cor:o.cor;g.fillStyle=c;g.strokeStyle=TINTA;g.lineWidth=2.4;g.lineJoin=g.lineCap='round';g.beginPath();
 if(o.f==='ret')g.roundRect(o.x,-o.y-o.a,o.l,o.a,Math.max(0,o.r||0));
 else if(o.f==='circ')g.arc(o.x,-o.y,Math.max(0,o.r),0,PI2);
 else if(o.f==='texto'){g.font=`700 ${o.tam||18}px "Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(o.txt==='@'||!o.txt?texto||'':o.txt,o.x,-o.y,o.larg||170);return}
 else{(o.pontos||[]).forEach(([x,y],i)=>i?g.lineTo(x,-y):g.moveTo(x,-y));
  if(o.f==='linha'){g.strokeStyle=c;g.lineWidth=o.esp||4;g.stroke();return}g.closePath()}
 if(o.oco){g.strokeStyle=c;g.lineWidth=5;g.stroke();return}if(CINE&&!o.sb&&c.length===7){const b=limites(o);if(b[2]-b[0]>9&&b[3]-b[1]>9)g.fillStyle=degr(g,c,b[0],b[1],b[2],b[3])}g.fill();if(!o.sb&&c.length<9)g.stroke()}
const defPeca=(proj,t)=>proj.objetos[t]?['#e5533d',proj.objetos[t]]:PECAS[t];
function caixa(proj,p){const d=defPeca(proj,p.tipo);if(!d)return[-30,0,30,60];let a=1e9,b=1e9,c=-1e9,e=-1e9;const v=(x,y)=>{a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);e=Math.max(e,y)};
 for(const o of d[1]){if(o.sb)continue;if(o.f==='ret'){v(o.x,o.y);v(o.x+o.l,o.y+o.a)}else if(o.f==='circ'){v(o.x-o.r,o.y-o.r);v(o.x+o.r,o.y+o.r)}else if(o.f==='texto')v(o.x,o.y);else(o.pontos||[]).forEach(k=>v(...k))}return[a,b,c,e]}

// ===== ESTADO DOS PERSONAGENS =====
const largCena=c=>c.camera==='seguir'?(c.largura||220):100;
const fimEv=e=>e.t+e.dur;
const durCena=c=>c.narr&&c.durN?c.durN:Math.max(2,c.durMin||0,...c.eventos.map(e=>fimEv(e)+.5));
const durTotal=p=>p.cenas.reduce((s,c)=>s+durCena(c),0);
function posIni(c,n){if(c.pos[n]!=null)return c.pos[n];const l=[...new Set(c.eventos.map(e=>e.quem))].filter(x=>!especial(x));const i=l.indexOf(n);return i<0?50:l.length===1?50:28+44*i/(l.length-1)}
function estado(c,n,t){
 const BD=bordaC(c),casa=posIni(c,n),ev=c.eventos.filter(e=>e.quem===n&&e.acao!=='falar'&&ACOES[e.acao]).sort((a,b)=>a.t-b.t),W=largCena(c);
 let x=casa,cur=null,ult=null,dir=0,dist=0;
 const fora=e=>(e.lado||(casa<W/2?'esq':'dir'))==='esq'?-14-BD:W+14+BD;
 if(ev[0]?.acao==='entrar')x=fora(ev[0]);
 for(const e of ev){if(t<e.t)break;if(cur&&t>=fimEv(cur))cur=null;
  if(INTER[e.acao]){const de=x,k=lim((t-e.t)/e.dur,0,1),x1=idaP(c,e,de,k);dist=Math.abs(x1-de);dir=k<INTER[e.acao]&&Math.abs(x1-de)>.4?Math.sign(x1-de):0;x=x1}else if(MOVE[e.acao]){const de=e.acao==='entrar'?fora(e):x;let ate=e.acao==='sair'?((e.lado||(x<W/2?'esq':'dir'))==='esq'?-14-BD:W+14+BD):e.para!=null?e.para:e.acao==='entrar'?casa:(x<W/2?x+26:x-26);
   const k=lim((t-e.t)/e.dur,0,1);x=lerp(de,ate,k);dist=Math.abs(ate-de)*k;dir=k<1?Math.sign(ate-de):0;}
  if(t<fimEv(e)){cur=e}else{ult=e;cur=null}}
 return{x,cur,ult,dir,dist,casa}}

// ===== CENÁRIO =====
function fundo(g,W,H,c,cam,t,img){
 const n=c.cenario,ch=H*.74,par=n.fundo==='parede';
 if(img){const k=Math.max(W/img.width,H/img.height);g.drawImage(img,(W-img.width*k)/2,(H-img.height*k)/2,img.width*k,img.height*k);return}
 const ce=CEUS[n.ceu]||CEUS.dia,gr=g.createLinearGradient(0,0,0,ch);gr.addColorStop(0,ce[0]);gr.addColorStop(1,ce[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const esc=['noite','espaco','aurora'].includes(n.ceu),semceu=['submarino','caverna','nave','castelo','plateia'].includes(n.fundo)||FDENTRO.has(n.fundo);
 if(!par&&!semceu){
  if(esc){g.fillStyle='#fff';for(let i=0;i<70;i++){g.globalAlpha=.35+.6*Math.abs(S(t*(.6+azar(i))+i));g.beginPath();g.arc(azar(i)*W,azar(i+99)*ch*.9,1+azar(i+7)*1.6,0,PI2);g.fill()}g.globalAlpha=1}
  if(!['nublado','vermelho','aurora'].includes(n.ceu)){g.fillStyle=esc?'#fff3c4':n.ceu==='dia'?'#ffd94a':'#ffb03a';const sy=n.ceu==='tarde'||n.ceu==='amanhecer'?ch*.72:H*.15;g.globalAlpha=.22;g.beginPath();g.arc(W*.82,sy,64,0,PI2);g.fill();g.globalAlpha=1;g.beginPath();g.arc(W*.82,sy,42,0,PI2);g.fill()}
  if(!(FUNDO3L&&n.clima==='nuvens')&&['nuvens','chuva','neve','tempestade','folhas'].includes(n.clima)){g.fillStyle=esc?'#5a6699':/chuva|tempes/.test(n.clima)?'#8793a1':'#fff';const N=n.clima==='nuvens'?4:7;for(let i=0;i<N;i++){const e=.8+azar(i+3)*.7,lw=W+320,x=((azar(i+20)*lw+t*(7+azar(i)*9)-cam*W/100*.12)%lw+lw)%lw-160,y=H*(.07+azar(i+40)*.22);g.globalAlpha=.92;g.beginPath();g.arc(x,y,26*e,0,PI2);g.arc(x+32*e,y-12*e,33*e,0,PI2);g.arc(x+68*e,y,26*e,0,PI2);g.rect(x,y,68*e,26*e);g.fill()}g.globalAlpha=1}
 }
 const of=cam*W/100*.35,mor=(cor,b,a,f)=>{g.fillStyle=cor;g.beginPath();g.moveTo(0,ch);for(let x=0;x<=W;x+=16)g.lineTo(x,ch-b-a*f(x+of));g.lineTo(W,ch);g.fill()};
 if(n.fundo==='montanhas'&&!FUNDO3L){const tri=(x,p)=>1-Math.abs((x%p+p)%p/p*2-1);mor(esc?'#2c3767':'#a5bfd6',34,170,x=>tri(x+90,520)*.8+tri(x,310)*.2);mor(esc?'#24305a':'#7fa8a5',16,92,x=>(S(x/140)+S(x/63+2)*.35+1.2)/2.2)}
 if(n.fundo==='floresta'&&!FUNDO3L){mor(esc?'#22405a':'#8fc9a0',90,70,x=>Math.abs(S(x/46))*.7+S(x/170)*.3);mor(esc?'#1b3348':'#5fa977',46,60,x=>Math.abs(S(x/36+1))*.8+S(x/120)*.2)}
 if(n.fundo==='cidade'&&!FUNDO3L)for(let i=Math.floor(of/86)-1;i<(of+W)/86+1;i++){const a=95+azar(i+500)*190,x=i*86-of;g.fillStyle=esc?'#242e58':['#9db4cd','#b3c3d6','#8ea6c2'][((i%3)+3)%3];g.fillRect(x,ch-a,80,a);g.fillStyle=esc?'#ffe08a':'#dfe9f3';for(let k=0;k<a/26-1;k++)for(let m=0;m<3;m++)if(azar(i*31+k*7+m)>.35)g.fillRect(x+11+m*22,ch-a+13+k*26,12,13)}
 if(n.fundo==='mar'){g.fillStyle=esc?'#1d3f78':'#3d9fd0';g.fillRect(0,ch-120,W,120);g.strokeStyle='#ffffff90';g.lineWidth=3;g.lineCap='round';for(let i=0;i<16;i++){const x=((azar(i)*W*1.2+S(t*.8+i)*18-of)%(W+90)+W+90)%(W+90)-60,y=ch-108+i%6*18;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+17,y-6,x+34,y);g.stroke()}}
 if(!FUNDO3L)fundoExtra(g,W,H,n,ch,of,esc,t);
 if(par){g.fillStyle=n.corParede||'#f3dfc3';g.fillRect(0,0,W,ch);g.fillStyle='#ffffff38';for(let x=-(of%90);x<W;x+=90)g.fillRect(x,0,45,ch);g.fillStyle='#fff';g.fillRect(0,ch-16,W,16);g.fillStyle='#00000022';g.fillRect(0,ch-2,W,3)}
 const cc=CHAOS[n.chao]||CHAOS.grama;g.fillStyle=cc;g.fillRect(0,ch,W,H-ch);
 if(n.chao==='rua'){g.fillStyle='#c3cad3';g.fillRect(0,ch,W,22);g.fillStyle='#ffe58a';const o=cam*W/100%150;for(let x=-o;x<W+150;x+=150)g.fillRect(x,H*.925,80,8)}
 else{g.fillStyle='#00000014';const o=cam*W/100;for(let i=0;i<46;i++){const x=((azar(i+60)*W*1.1-o)%(W*1.1)+W*1.1)%(W*1.1)-20,y=ch+12+azar(i+160)*(H-ch-14);if(['piso','ladrilho','metal','madeira','tapete'].includes(n.chao))continue;g.beginPath();g.ellipse(x,y,5+azar(i)*14,2.4,0,0,PI2);g.fill()}
  if(['piso','ladrilho','metal','madeira'].includes(n.chao)){g.strokeStyle='#0000001f';g.lineWidth=3;for(let i=1;i<5;i++){const y=ch+(H-ch)*(i/5)**1.4;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}if(n.chao!=='piso'&&n.chao!=='madeira')for(let i=-9;i<20;i++){const o=(cam*W/100)%130;g.beginPath();g.moveTo(W/2+(i*130-o-W/2)*.72,ch);g.lineTo(W/2+(i*130-o-W/2)*1.3,H);g.stroke()}}
  if(n.chao==='lava'){g.strokeStyle='#ff7a2a';g.lineWidth=5;const o=cam*W/100;for(let i=0;i<9;i++){const x=i*170-o%170,y=ch+20+azar(i)*(H-ch-50);g.globalAlpha=.6+.4*S(t*2+i);g.beginPath();g.moveTo(x,y);g.lineTo(x+40,y+14);g.lineTo(x+66,y+4);g.lineTo(x+120,y+20);g.stroke()}g.globalAlpha=1}}
 if(esc&&!par&&!semceu){g.fillStyle='#0b123455';g.fillRect(0,ch,W,H-ch)}}
var clima=function(g,W,H,n,t){
 if(n.fundo==='parede')return;
 if(n.clima==='chuva'){g.strokeStyle='#d5ecfaaa';g.lineWidth=2.2;g.beginPath();for(let i=0;i<120;i++){const y=(azar(i)*H+t*(820+azar(i+5)*260))%(H+40)-30,x=azar(i+31)*(W+80)-y*.1;g.moveTo(x,y);g.lineTo(x-3,y+22)}g.stroke()}
 if(n.clima==='neve'){g.fillStyle='#fff';for(let i=0;i<90;i++){const y=(azar(i)*H+t*(50+azar(i+5)*55))%(H+16)-8,x=azar(i+31)*W+S(t+i)*20;g.beginPath();g.arc(x,y,2+azar(i+9)*3,0,PI2);g.fill()}}};

// ===== BALÕES E LEGENDAS =====
function quebra(g,txt,lm){const l=[];let a='';for(const p of String(txt).split(/\s+/)){if(a&&g.measureText(a+' '+p).width>lm){l.push(a);a=p}else a=a?a+' '+p:p}if(a)l.push(a);return l}
function balao0(g,W,x,y,txt,k,ja){
 const F=W>1000?27:28;g.font=`600 ${F}px "Trebuchet MS","Segoe UI",sans-serif`;g.textAlign='center';g.textBaseline='middle';
 const ls=quebra(g,txt,W>1000?400:330),l=Math.max(60,...ls.map(s=>g.measureText(s).width))+38,a=ls.length*F*1.2+24;
 const lado=y<a*.55;let bx=lado?ladoBalao(W,x,l):lim(x,l/2+14,W-l/2-14),by=lado?46:Math.max(14,y-a-26);
 for(const o of ja)if(Math.abs(o[0]-bx)<(o[2]+l)/2+6&&by<o[1]+o[3]+6&&by+a>o[1]-6){const cima=o[1]-a-12;if(cima>8)by=cima;else bx=bx<o[0]?lim(o[0]-(o[2]+l)/2-10,l/2+8,W-l/2-8):lim(o[0]+(o[2]+l)/2+10,l/2+8,W-l/2-8)}
 ja.push([bx,by,l,a]);g.save();g.translate(x,y);g.scale(k,k);g.translate(-x,-y);
 g.fillStyle='#fff';g.strokeStyle=TINTA;g.lineWidth=4;g.lineJoin='round';const px=lim(x,bx-l/2+30,bx+l/2-30);
 g.beginPath();g.roundRect(bx-l/2,by,l,a,20);g.stroke();g.beginPath();g.moveTo(px-13,by+a-2);g.lineTo(lim(x,px-60,px+60),lado?by+a+26:Math.max(by+a+14,y-4));g.lineTo(px+13,by+a-2);g.stroke();g.fill();g.beginPath();g.roundRect(bx-l/2,by,l,a,20);g.fill();
 g.fillStyle=TINTA;ls.forEach((s,i)=>g.fillText(s,bx,by+12+F*.6+i*F*1.2));g.restore()}
function legenda(g,W,H,txt){const F=W>1000?29:31;g.font=`600 ${F}px "Trebuchet MS","Segoe UI",sans-serif`;g.textAlign='center';g.textBaseline='middle';const ls=quebra(g,txt,W*.84),a=ls.length*F*1.24+20,l=Math.max(...ls.map(s=>g.measureText(s).width))+40,y=H-a-(W>1000?22:90);g.fillStyle='#1d2433e6';g.beginPath();g.roundRect(W/2-l/2,y,l,a,12);g.fill();g.fillStyle='#fff';ls.forEach((s,i)=>g.fillText(s,W/2,y+10+F*.62+i*F*1.24))}

