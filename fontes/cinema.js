// ===== VERSÃO 3: visual de cinema, diretor automático, modelos de vídeo e frases prontas =====
let CINE=true;const cTom={};
function tom2(c,f){const k=c+f;if(cTom[k])return cTom[k];const v=parseInt(c.slice(1,7),16),m=x=>Math.round(f>0?x+(255-x)*f:x*(1+f));return cTom[k]=`rgb(${m(v>>16&255)},${m(v>>8&255)},${m(v&255)})`}
function degr(g,c,x0,y0,x1,y1){if(!CINE||!/^#[0-9a-f]{6}$/i.test(c||''))return c;const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,tom2(c,.2));q.addColorStop(.5,c);q.addColorStop(1,tom2(c,-.2));return q}
function limites(o){if(o.f==='ret')return[o.x,-o.y-o.a,o.x+o.l,-o.y];if(o.f==='circ')return[o.x-o.r,-o.y-o.r,o.x+o.r,-o.y+o.r];const x=o.pontos.map(p=>p[0]),y=o.pontos.map(p=>-p[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]}
const INT=n=>['parede','nave','plateia','castelo'].includes(n.fundo)||FDENTRO.has(n.fundo);
function atmosfera(g,W,H,n,t){if(!CINE)return;const ch=H*.74;let q=g.createLinearGradient(0,ch,0,H);q.addColorStop(0,'rgba(255,255,255,.12)');q.addColorStop(.35,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(10,14,40,.3)');g.fillStyle=q;g.fillRect(0,ch,W,H-ch);
 if(INT(n)){q=g.createLinearGradient(0,0,0,ch);q.addColorStop(0,'rgba(20,16,50,.24)');q.addColorStop(.6,'rgba(255,240,210,.1)');q.addColorStop(1,'rgba(20,16,50,.12)');g.fillStyle=q;g.fillRect(0,0,W,ch);return}
 if(['caverna','submarino'].includes(n.fundo))return;
 const cl={dia:'255,255,255',tarde:'255,214,150',amanhecer:'255,220,214',rosa:'255,228,220',nublado:'226,232,240',noite:'96,118,200',vermelho:'255,130,80',aurora:'90,220,190'}[n.ceu];if(cl){q=g.createLinearGradient(0,ch-210,0,ch);q.addColorStop(0,`rgba(${cl},0)`);q.addColorStop(1,`rgba(${cl},.5)`);g.fillStyle=q;g.fillRect(0,ch-210,W,210)}
 if(['dia','tarde','amanhecer','rosa'].includes(n.ceu)&&!/chuva|tempes/.test(n.clima)){const sx=W*.82,sy=n.ceu==='dia'||n.ceu==='rosa'?H*.15:ch*.72;g.save();g.beginPath();g.rect(0,0,W,ch);g.clip();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=(n.ceu==='dia'||n.ceu==='rosa'?1.75:2.3)+i*.23+S(t*.12+i)*.05,L=W*1.15,w=.05+azar(i)*.045;q=g.createRadialGradient(sx,sy,50,sx,sy,L);q.addColorStop(0,`rgba(255,236,180,${.13+.05*S(t*.5+i*2)})`);q.addColorStop(1,'rgba(255,236,180,0)');g.fillStyle=q;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a-w)*L,sy+S(a-w)*L);g.lineTo(sx+Math.cos(a+w)*L,sy+S(a+w)*L);g.fill()}g.restore()}}
const frCache={};
function frenteCena(g,W,H,n,cam,t){if(!CINE||n.imagem)return;const tp=['floresta','montanhas','colinas','ruínas','selva','pântano','cachoeiras'].includes(n.fundo)&&['grama','terra','neve'].includes(n.chao)?'mato':n.fundo==='submarino'?'mar':n.fundo==='caverna'?'rocha':null;if(!tp)return;const k=tp+W+(n.chao==='neve'?'n':'');
 if(!frCache[k]){const z=5,c=document.createElement('canvas');c.width=W/z;c.height=H/z;const q=c.getContext('2d');q.scale(1/z,1/z);q.lineCap='round';for(const l of[0,1])for(let i=0;i<30;i++){const x=l?W-azar(i)*W*.15:azar(i+50)*W*.15,b=1-(l?W-x:x)/(W*.17),h=(50+azar(i+9)*120)*b+16;if(tp==='rocha'){q.fillStyle='#120f1e';q.beginPath();q.moveTo(x-46,H+4);q.lineTo(x+azar(i)*14,H-h*.8);q.lineTo(x+46,H+4);q.fill()}else{q.strokeStyle=tp==='mar'?['#0b3f63','#0d4c70'][i%2]:n.chao==='neve'?['#7f9bb5','#94aec6'][i%2]:['#173f2c','#1f5236','#24603d'][i%3];q.lineWidth=11+azar(i+3)*9;q.beginPath();q.moveTo(x,H+10);q.quadraticCurveTo(x+(azar(i+4)-.5)*26,H-h*.6,x+(azar(i+5)-.5)*96,H-h);q.stroke()}}frCache[k]=c}
 g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const d=S(t*.9)*5;g.drawImage(frCache[k],-14+d,-6,W+28,H+14);g.restore()}
function vinheta(g,W,H,a){const q=g.createRadialGradient(W/2,H*.5,Math.min(W,H)*.45,W/2,H*.5,Math.hypot(W,H)*.56);q.addColorStop(0,'rgba(8,8,30,0)');q.addColorStop(1,`rgba(8,8,30,${a})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
function legendaViva(g,W,H,e,s){const pw=e.quem==='narrador'&&palT(e),ps=String(e.texto).split(/\s+/),tot=ps.reduce((a,p)=>a+p.length+2,0),k=lim(s/Math.max(.4,e.dur-.3),0,.999)*tot;let a=0,at=0;for(let i=0;i<ps.length;i++){a+=ps[i].length+2;if(pw?s<pw[i]?.[1]:k<a){at=i;break}at=i}
 const gs=[];let b=[],l=0;ps.forEach((p,i)=>{if(b.length&&(l+p.length>(W>1000?26:17)||/[.!?:]$/.test(ps[i-1]))){gs.push(b);b=[];l=0}b.push(i);l+=p.length+1});gs.push(b);const gr=gs.find(x=>x.includes(at)),F=W>1000?46:58;g.save();g.font=`800 ${F}px "Trebuchet MS","Segoe UI",sans-serif`;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';const sp=F*.3,ls=gr.map(i=>g.measureText(ps[i]).width),T=ls.reduce((x,y)=>x+y,0)+sp*(gr.length-1),z=Math.min(1,W*.92/T);g.translate(W/2,H*(W>1000?.9:.3));g.scale(z,z);let x=-T/2;gr.forEach((i,j)=>{g.save();g.translate(x+ls[j]/2,0);const v=i===at;if(v)g.scale(1.1,1.1);g.textAlign='center';g.lineWidth=F*.26;g.strokeStyle='#12151f';g.strokeText(ps[i],0,3);g.fillStyle=v?'#ffd23f':'#ffffff';g.fillText(ps[i],0,0);g.restore();x+=ls[j]+sp});g.restore()}

// ===== DIRETOR AUTOMÁTICO =====
function dirige(p){const usa=[];p.cenas.forEach((c,ci)=>{c.eventos=c.eventos.filter(e=>!e.auto);const ev=[...c.eventos].sort((a,b)=>a.t-b.t),man=t=>ev.some(e=>e.acao===t),nv=x=>c.eventos.push({id:uid(),quem:'cena',auto:true,...x});
  const mexe=(a,b)=>ev.some(e=>(MOVE[e.acao]||['magia','golpear','socar','chutar','pular','mortal','cair','arremessar','atirar','rajada','gancho','voadora','girar','escalar','breakdance'].includes(e.acao)||e.acao==='efeito'||e.acao==='titulo')&&e.t<b-.15&&fimEv(e)>a+.15);
  if(!man('camera')&&c.camera==='fixa'){let n=0,ult=null;const fs=ev.filter(e=>e.acao==='falar'&&!especial(e.quem));fs.forEach(e=>{if(e.t<1.1||mexe(e.t,fimEv(e))||e.dur<1.1){ult=null;return}n++;if(n%4===0&&e.quem===ult)return;const pl=e.balao==='grito'||e.balao==='pensamento'?'detalhe':['medio','close','medio','close'][n%4];nv({acao:'camera',plano:pl==='detalhe'?'close':pl,alvo:e.quem,t:Math.max(0,e.t-.12),dur:e.dur+.12,...(n%3===2?{mov:n%2?'aproxima':'esquerda'}:{}),...(ult&&ult!==e.quem?{corte:true}:{})});ult=e.quem})}
  for(const e of ev){if(e.acao!=='falar'||especial(e.quem)||e.auto)continue;const g=sente(e.texto).gesto;if(g&&!ev.some(z=>z.quem===e.quem&&z.acao!=='falar'&&z.t<e.t+Math.min(e.dur,ACOES[g][1])&&fimEv(z)>e.t+.05)&&!ACOES[ev.filter(z=>z.quem===e.quem&&z.acao!=='falar'&&z.t<=e.t).pop()?.acao]?.[3])c.eventos.push({id:uid(),quem:e.quem,acao:g,auto:true,t:e.t+.05,dur:Math.min(ACOES[g][1],e.dur)})}
  if(!man('efeito')){let cf=false;const ns=[...new Set(ev.map(e=>e.quem))].filter(q=>!especial(q)),perto=(q,t)=>ns.filter(z=>z!==q).map(z=>[z,Math.abs(estado(c,z,t).x-estado(c,q,t).x)]).filter(z=>z[1]<34).sort((a,b)=>a[1]-b[1])[0]?.[0];
   for(const e of ev){if(especial(e.quem)||e.auto)continue;const f=(tipo,dt=0,x={})=>{const t=Math.max(0,e.t+dt);if(!c.eventos.some(z=>z.auto&&z.acao==='efeito'&&z.alvo===(x.alvo||e.quem)&&Math.abs(z.t-t)<.4))nv({acao:'efeito',tipo,alvo:e.quem,t,dur:EFEITOS[tipo][1],...x})};
    if(e.acao==='cair'){f('poeira',e.dur*.55,{tam:1.3});f('estrelas',e.dur*.9)}if(e.acao==='pular'||e.acao==='mortal')f('poeira',e.dur*.8);const DA={rugir:['ondasonora',.2],pisotear:['choque',.5],crescer:['aura',0,{dur:e.dur+.3}],encolher:['magico',0],investida:['poeira',.1],espirrar:['agua',.55,{tam:.7}],beijo:['coracoes',.4],facepalm:['gota',.2],vergonha:['gota',.2],calor:['gota',.1],surtar:['raiva',.1],carregar:['aura',.1],rajada:['tremor',.45,{tam:.6}],cantar:['notas',.1],tocarflauta:['notas',.1],tocartambor:['notas',.1],sambar:['notas',.1],forro:['notas',.1],discoteca:['notas',.1],breakdance:['notas',.1],escorregar:['poeira',.6],cavar:['poeira',.3],fotografar:['flash',.5],mostrarobj:['estrelas',.2],levargolpe:['estrelas',.2],saltitar:['notas',.1]}[e.acao];if(DA)f(DA[0],e.dur*DA[1],DA[2]||{});if(e.acao==='pisotear'||e.acao==='rugir'&&(p.personagens.find(z=>z.nome===e.quem)?.altura||1)>1.6)f('tremor',e.dur*.3,{alvo:undefined,x:50,dur:.8});if(GOLPES[e.acao]){const v=(e.alvo&&ns.includes(e.alvo)?e.alvo:null)||(PERTO[e.acao]?perto(e.quem,e.t):null),th=e.t+e.dur*GOLPES[e.acao];if(v&&!ev.some(z=>z.quem===v&&z.acao!=='falar'&&z.t<th+.9&&fimEv(z)>th-.05))c.eventos.push({id:uid(),quem:v,acao:'levargolpe',auto:true,t:th,dur:.9});if(v&&!['socar','chutar','golpear'].includes(e.acao))f(['arremessar','rasteira'].includes(e.acao)?'estrelas':'choque',e.dur*GOLPES[e.acao],{alvo:v,tam:.7})}
    if(e.acao==='socar'||e.acao==='chutar'){const v=perto(e.quem,e.t);if(v){f('choque',e.dur*.48,{alvo:v,tam:.7});f('estrelas',e.dur*.55,{alvo:v})}}if(e.acao==='assustar')f('exclamacao',.05);if(e.acao==='pensar')f(e.t>4?'ideia':'interrogacao',e.dur*.45);if(e.acao==='bravo')f('raiva',.1);if(e.acao==='abracar')f('coracoes',.2);if((e.acao==='dancar'||e.acao==='tocar'))f('notas',.1,{dur:Math.max(1,e.dur-.2)});if(e.acao==='comemorar'&&!cf){cf=true;f('confete',.1)}if(e.acao==='levitar')f('magico',.2);if(e.acao==='golpear'&&perto(e.quem,e.t))f('choque',e.dur*.45,{alvo:perto(e.quem,e.t),tam:.6})}}
  {if(ci)nv({acao:'som',tipo:'whoosh',t:0,dur:.5,vol:.7});for(const e of ev)if(e.acao==='titulo'&&e.estilo!=='impacto')nv({acao:'som',tipo:'brilho',t:e.t,dur:1.2,vol:.7});else if(e.acao==='titulo')nv({acao:'som',tipo:'grave',t:e.t,dur:1.6})}
  if(ci&&(!c.transicao||c.transicao==='fade'))c.transicao=TRANS[[2,3,0,4][ci%4]];
  for(const e of ev)usa.push(e.tipo||e.acao);for(const o of c.cenario.pecas)if(!o.anim&&['baloes','nuvem','fantasma','peixe','ufo','balao'].includes(o.tipo))o.anim='flutuar'});
 if(p.musica==='nenhuma'&&!p.musicaAudio){const q=l=>usa.filter(x=>l.includes(x)).length,esc=p.cenas.filter(c=>['cemiterio','caverna','masmorra'].includes(c.origem?.base)||c.filtro==='terror').length;p.musica=q(['socar','chutar','golpear','magia','laser','energia','explosao','meteoros'])>=3?'ação':esc>=p.cenas.length/2?'suspense':q(['abracar','chorar','coracoes','dormir'])>=2?'calma':'alegre'}p.direcao=true;poeCreditos(p)}
const semDirecao=p=>{p.cenas.forEach(c=>c.eventos=c.eventos.filter(e=>!e.auto));p.direcao=false;poeCreditos(p)};

// ===== VÍDEOS PRONTOS =====
const PRONTOS=[
{n:'Duelo de heróis',d:'Ação com poderes',m:'ação',t:4,x:`Título: O Último Duelo
Volt é um herói.
Zorg é um monstro.

Cena: noite neon
Narrador: A cidade só tinha uma esperança.
Zorg entra e ri.
Zorg grita: Esta cidade agora é minha!
Volt entra voando.
Volt: Não enquanto eu estiver aqui.
Zorg fica bravo.
Volt lança um laser em Zorg.
Zorg cai.
Aura em Volt.
Impacto: BOOM!
Explosão em Zorg.
Volt comemora.

Cena: parquinho
Narrador: E todos voltaram a sorrir.
Volt acena.
Volt: Até a próxima aventura!`},
{n:'Noite de susto',d:'Terror divertido',m:'suspense',t:9,x:`Título: A Noite dos Sustos
Lia é uma menina.
Osso é um esqueleto.

Cena: cemitério
Narrador: Lia só queria cortar caminho.
Lia entra na ponta do pé.
Som: porta rangendo
Lia: Não tem nada aqui. Nada mesmo.
Raio.
Osso entra andando como zumbi.
Lia se assusta.
Lia grita: Um esqueleto!
Osso se assusta.
Osso: Onde? Eu morro de medo deles!
Lia pensa.
Lia ri.
Osso dança.
Narrador: Foi o começo de uma bela amizade.`},
{n:'Comédia de escritório',d:'Diálogo engraçado',m:'alegre',t:7,x:`Título: Reunião Urgente
Caio é um executivo.
Duda é uma cientista.

Cena: escritório
Caio entra correndo.
Caio grita: Reunião urgente! Todo mundo!
Duda entra.
Duda: O que aconteceu, chefe?
Caio pensa.
Caio: Esqueci o motivo da reunião.
Som: silêncio constrangedor
Duda fica brava.
Duda: Essa reunião podia ser um e-mail.
Caio: Ótima ideia! Vamos marcar outra para falar disso.
Duda cai.
Som: trombone triste
Caio aplaude.`},
{n:'Você sabia?',d:'Curiosidade para Shorts',m:'alegre',v:1,t:5,x:`Título: Você sabia?
Nina é uma professora.

Cena: fundo do mar
Nina entra nadando.
Narrador: O polvo tem três corações.
Nina se assusta.
Nina: Três? E eu mal cuido de um!
Narrador: E o sangue dele é azul.
Nina pensa.

Cena: laboratório
Nina entra e aponta.
Nina: O azul vem do cobre que leva o oxigênio.
Nina comemora.
Narrador: Siga para mais curiosidades!`},
{n:'Fábula',d:'História infantil',m:'calma',t:6,x:`Título: O Coelho Apressado
Pipo é um coelho de pé.
Bruno é um urso de pé.

Cena: floresta ao amanhecer
Narrador: Pipo vivia correndo.
Pipo entra correndo.
Pipo: Não tenho tempo para nada!
Bruno entra.
Bruno acena.
Bruno: Bom dia! Já viu o sol nascer hoje?
Pipo para.
Pipo pensa.
Pipo senta.
Pipo: Que lindo. Nunca tinha reparado.
Bruno abraça.
Narrador: Quem corre demais perde a paisagem.`},
{n:'Missão no espaço',d:'Aventura de ficção',m:'suspense',t:5,x:`Título: Sinal de Kepler
Teo é um astronauta.
Blip é um alien.

Cena: nave
Teo entra.
Teo: Base, estou recebendo um sinal estranho.
Terremoto.
Teo se assusta.
Teo grita: Vamos cair!

Cena: espaço
Teo entra e procura.
Blip entra.
Teletransporte em Blip.
Blip: Olá, humano. Você trouxe a pizza?
Teo pensa.
Teo: Então o sinal era um pedido de entrega?
Blip comemora.`},
{n:'Magia no castelo',d:'Fantasia',m:'ação',t:9,x:`Título: O Feitiço Proibido
Merlo é um mago.
Kael é um cavaleiro.

Cena: sala do trono
Merlo entra.
Círculo mágico em Merlo.
Merlo grita: Finalmente, o poder supremo!
Kael entra correndo.
Kael: Pare, Merlo! Esse feitiço é instável!
Merlo lança magia em Kael.
Escudo mágico em Kael.
Kael golpeia.
Explosão em Merlo.

Cena: ruínas à tarde
Narrador: Quando a poeira baixou...
Merlo entra.
Merlo: Talvez eu devesse ter lido o manual.
Kael ri.`},
{n:'Divulgue seu negócio',d:'Anúncio vertical',m:'alegre',v:1,t:6,x:`Título: Bateu a fome?
Bia é uma mulher.
Tonho é um chef.

Cena: rua de lojas
Bia entra.
Bia: Queria algo gostoso e rápido.
Tonho entra e acena.
Tonho grita: Chegou no lugar certo!
Bia come.
Corações em Bia.
Bia grita: É a melhor coisa que já comi!
Tonho comemora.
Narrador: Peça agora pelo nosso WhatsApp.
Impacto: Sua marca aqui`},
{n:'Show de talentos',d:'Dança e música',m:'alegre',t:6,x:`Título: Show de Talentos
Rita é uma mulher.
Beto é um robô.
Léo é um menino.

Cena: palco
Cortina de teatro.
Narrador: Hoje, no palco, tudo pode acontecer!
Rita entra.
Rita samba.
Rita rodopia.
Pétalas ao vento.
Beto entra.
Beto dança como robô.
Curto-circuito em Beto.
Beto grita: Isso não estava no ensaio!
Léo entra de skate.
Léo planta bananeira.
Léo dança break.
Rita: Já temos um campeão!
Som: aplausos
Léo comemora.`},
{n:'Treino do campeão',d:'Esporte e humor',m:'ação',t:6,x:`Título: Treino do Campeão
Max é um homem.
Zefa é uma vovó.

Cena: campo
Objetos: gol, cesta de basquete
Max entra saltitando.
Max: Hoje eu bato meu recorde!
Max faz flexão.
Max faz polichinelo.
Max sente calor.
Zefa entra.
Zefa: Só isso, meu filho?
Zefa dá uma estrelinha.
Zefa faz agachamento.
Zefa faz flexão.
Max surta.
Max: Quantos anos a senhora tem?
Zefa manda um beijo.
Som: ba dum tss`},
{n:'Caça ao tesouro',d:'Aventura pirata',m:'suspense',t:6,x:`Título: O Tesouro do Dragão
Jack é um pirata.
Mia é uma princesa.

Cena: caverna
Objetos: dragão, baú, barril
Jack entra na ponta do pé.
Jack: O tesouro está bem ali.
Mia entra.
Mia pega a tocha acesa.
Mia cochicha.
Mia: Cuidado, ele está dormindo.
Jack espirra.
Som: rugido
Terremoto.
Jack grita: Corre!
Jack arremessa a bomba em Mia.
Mia surta.

Cena: praia à tarde
Objetos: baú, navio
Mia entra.
Jack entra mancando.
Jack mostra o troféu.
Chuva de dinheiro.
Mia: Da próxima vez, tome um antialérgico.`},
{n:'Luta de artes marciais',d:'Golpes e poderes',m:'ação',t:6,x:`Título: Punho de Aço
Kai é um ninja.
Dan é um vampiro.

Cena: ruínas à tarde com folhas
Kai entra correndo como ninja.
Dan entra.
Dan fica em guarda.
Kai fica em guarda.
Dan: Você não devia ter vindo.
Kai dá uma voadora em Dan.
Dan dá um gancho em Kai.
Kai dá uma rasteira em Dan.
Dan carrega o poder.
Dan dispara uma rajada em Kai.
Bomba de fumaça em Kai.
Kai dá um chute giratório em Dan.
Impacto: K.O.!
Kai faz uma reverência.`},
{n:'O gigante e a menina',d:'Criaturas e tamanhos',m:'suspense',t:6,x:`Título: O Gigante e a Menina
Lua é uma menina de cabelo ruivo cacheado.
Tico é um cachorro pequeno.
Grum é um monstro gigante verde com chifres.

Cena: floresta
Lua entra.
Tico entra correndo.
Lua: Que barulho foi esse, Tico?
Grum entra.
Grum ruge.
Tico se assusta.
Lua se assusta.
Grum: Desculpem. Era só a minha barriga.
Lua ri.
Lua arremessa uma pizza em Grum.
Grum come.
Grum: Alguém tem mais trinta dessas?
Tico abana o rabo.`},
{n:'Dragão no castelo',d:'Batalha épica',m:'ação',t:6,x:`Título: O Dragão Vermelho
Kael é um cavaleiro.
Íris é uma maga de cabelo branco longo.

Cena: castelo à tarde
Um dragão gigante vermelho entra voando.
O dragão ruge.
Kael entra correndo.
Íris entra.
Kael grita: Protejam o castelo!
O dragão cospe fogo em Kael.
Íris lança magia no dragão.
O dragão encolhe.
Kael: Ele ficou do tamanho de um gato!
O dragão se assusta.
Íris: Agora ele é fofo.
Kael abraça o dragão.`}];

// ===== FRASES PRONTAS (montador) =====
const FRASE={parado:'para',andar:'anda',correr:'corre',entrar:'entra',sair:'sai',furtivo:'anda na ponta do pé',zumbi:'anda como zumbi',voar:'voa',nadar:'nada',dirigir:'dirige',empurrar:'empurra',pular:'pula',mortal:'dá um mortal',sentar:'senta',agachar:'se agacha',ajoelhar:'se ajoelha',cair:'cai',dormir:'dorme',levitar:'levita',desviar:'desvia',procurar:'procura',apontar:'aponta',reverencia:'faz uma reverência',acenar:'acena',rir:'ri',chorar:'chora',assustar:'se assusta',bravo:'fica bravo',pensar:'pensa',comemorar:'comemora',aplaudir:'aplaude',abracar:'abraça',dancar:'dança',socar:'dá um soco',chutar:'chuta',golpear:'golpeia',magia:'lança magia',tocar:'toca violão',telefonar:'mexe no celular',comer:'come'};
const FEF={explosao:'Explosão',raio:'Raio',laser:'Laser',energia:'Bola de energia',fogo:'Fogo',gelo:'Gelo',eletrico:'Eletricidade',aura:'Aura',choque:'Onda de choque',cura:'Cura',teletransporte:'Teletransporte',escudo:'Escudo mágico',vortice:'Buraco negro',meteoros:'Chuva de meteoros',invocacao:'Círculo mágico',confete:'Confete',fogos:'Fogos',coracoes:'Corações',fumaca:'Fumaça',tremor:'Terremoto',ideia:'Lâmpada',luzdivina:'Luz divina',flash:'Clarão',glitch:'Falha digital',notas:'Notas musicais',agua:'Respingo'};
