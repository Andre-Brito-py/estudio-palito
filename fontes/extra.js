// ===== VERSÃO 2: mais ações, peças, cenários, luz, efeitos e câmera =====
const especial=q=>q==='narrador'||q==='cena';
Object.assign(ACOES,{voar:['Voar',2.2],nadar:['Nadar',2.6],dirigir:['Dirigir',2.4],furtivo:['Na ponta do pé',2.4],zumbi:['Andar zumbi',3],empurrar:['Empurrar',2.4],abracar:['Abraçar',1.8,'feliz'],ajoelhar:['Ajoelhar',1,null,1],agachar:['Agachar',.8,null,1],levitar:['Levitar',2.5,'neutro',1],reverencia:['Reverência',1.4],procurar:['Procurar',2],comer:['Comer',2.2,'feliz'],telefonar:['Celular',2.2],tocar:['Tocar violão',3,'feliz'],golpear:['Golpear',.8,'bravo'],magia:['Lançar magia',1.4,'bravo'],desviar:['Desviar',.9,'surpreso']});
Object.assign(MOVE,{voar:1,nadar:1,dirigir:1,furtivo:1,zumbi:1,empurrar:1});
const JEITOS=['andar','correr','furtivo','zumbi','voar','nadar','dirigir','empurrar'];
const jeito=e=>e.modo||(JEITOS.includes(e.acao)&&e.acao!=='andar'?e.acao:e.correndo?'correr':'andar');
const GRUPOS={Mover:['andar','correr','entrar','sair','furtivo','zumbi','voar','nadar','dirigir','empurrar'],Corpo:['parado','pular','mortal','sentar','agachar','ajoelhar','cair','dormir','levitar','desviar','procurar','apontar','reverencia'],'Sentir':['acenar','rir','chorar','assustar','bravo','pensar','comemorar','aplaudir','abracar'],'Fazer':['dancar','socar','chutar','golpear','magia','tocar','telefonar','comer']};
Object.assign(POSE,{
 voar:(p,s)=>({rot:74,up:62+5*S(s*4),bE:138,aE:8,bD:-14,aD:6,pE:-6+3*S(s*9),cE:-8,pD:5-3*S(s*9),cD:-10,cab:-34}),
 nadar:(p,s)=>({rot:78,up:42+4*S(s*3),bE:90+88*S(s*5),aE:12,bD:90-88*S(s*5),aD:12,pE:18*S(s*11),cE:-10,pD:-18*S(s*11),cD:-10,cab:-30}),
 dirigir:(p,s)=>({pE:84,cE:-50,pD:88,cD:-52,bE:66,aE:20,bD:62,aD:26,up:19+S(s*24)*.6}),
 furtivo:(p,s,d)=>({...passo(d/60*PI2,30,70,10,95),lean:22,bE:48,bD:52,cab:-8}),
 zumbi:(p,s,d)=>({...passo(d/60*PI2,18,12,0,0),bE:86+5*S(s*3),aE:4,bD:94-5*S(s*3),aD:-4,lean:4+5*S(s*2.4),cab:12*S(s*1.7)}),
 empurrar:(p,s,d)=>({...passo(d/70*PI2,30,45,0,0),lean:26,bE:62,aE:8,bD:66,aD:6}),
 abracar:(p,s)=>({bE:72,aE:26,bD:66,aD:34,lean:7+2*S(s*3),cab:5}),
 ajoelhar:()=>({pE:4,cE:-94,pD:88,cD:-88,bE:18,aE:34,bD:22,aD:40}),
 agachar:(p,s)=>({pE:78,cE:-138,pD:92,cD:-140,lean:22,bE:34,aE:62,bD:40,aD:62,cab:-12+S(s*3)}),
 levitar:(p,s)=>({up:30+6*S(s*2.2),pE:76,cE:-128,pD:84,cD:-126,bE:40,aE:55,bD:44,aD:55}),
 reverencia:p=>{const k=S(Math.min(1,p*1.25)*Math.PI);return{lean:62*k,cab:16*k,bE:-46*k,bD:58*k,aD:lerp(10,64,k)}},
 procurar:(p,s)=>({bD:128,aD:98,lean:7+3*S(s*2.4),cab:9*S(s*3.1)}),
 comer:(p,s)=>{const k=.5+.5*S(s*6);return{bD:lerp(38,58,k),aD:lerp(70,112,k),bE:16,aE:40,cab:4*k}},
 telefonar:(p,s)=>({bD:46,aD:78,bE:42,aE:80,cab:15+S(s*2)}),
 tocar:(p,s)=>({bE:66,aE:44,bD:-12+3*S(s*14),aD:92+14*S(s*14),lean:-5+3*S(s*5),cab:7*S(s*5)}),
 golpear:p=>{const k=suave(lim((p-.3)/.22,0,1)),v=1-suave(lim((p-.72)/.28,0,1));return{bD:lerp(196,52,k)*v+9*(1-v),aD:lerp(28,4,k),lean:lerp(-9,17,k)*v,pE:-24*v,pD:28*v,cD:-20*v,bE:-36*k}},
 magia:(p,s)=>({bD:p<.35?lerp(20,158,p/.35):94,aD:p<.35?30:0,bE:p<.35?120:-40,lean:p<.35?-7:9,pE:-18,pD:20,cD:-12}),
 desviar:p=>{const k=S(p*Math.PI);return{lean:-46*k,pE:26*k,cE:-54*k,pD:34*k,cD:-62*k,bE:-70*k,bD:62*k,cab:12*k}}});

// ===== NOVAS PEÇAS =====
const CAT={Natureza:'arvore pinheiro coqueiro arbusto flor pedra cacto cogumelo tronco nuvem lua planeta estalagmite estalactite alga coral peixe'.split(' '),Cidade:'casa predio loja poste banco barraca carro conversivel onibus moto bicicleta semaforo placa neon hidrante lixeira fonte escorregador'.split(' '),Casa:'mesa cadeira sofa cama estante tv computador janela porta quadro lousa abajur geladeira fogao pia vaso tapete relogio espelho piano escada'.split(' '),Trabalho:'balcao maca bancada frasco cofre maquina painel robo servidor'.split(' '),Aventura:'castelo torre trono tocha bau espada fogueira tenda ponte lapide abobora fantasma portal caldeirao bandeira foguete ufo aviao barco cristal'.split(' '),Fazenda:'celeiro moinho feno vaca galinha cerca'.split(' '),Festa:'bolo presente balao baloes trofeu bola guardasol holofote caixadesom microfone rodagigante caixa'.split(' ')};
Object.assign(PECAS,(()=>{const R=(x,y,l,a,cor,r)=>({f:'ret',x,y,l,a,cor,r}),C=(x,y,r,cor)=>({f:'circ',x,y,r,cor}),P=(cor,...pontos)=>({f:'poli',pontos,cor}),L=(cor,esp,...pontos)=>({f:'linha',pontos,cor,esp}),T=(x,y,tam,cor)=>({f:'texto',x,y,tam,cor,txt:'@'}),O=(x,y,r,c)=>({...C(x,y,r,c),sb:1}),rd=(x,r=15)=>[C(x,r,r,'#2a3040'),C(x,r,r*.42,'#cfd6de')],n=k=>[...Array(k).keys()],M='#8a5a3a',V='#bfe3f5',CI='#465066';
return{
 cacto:['#4aa05c',[R(-11,0,22,96,'@',11),R(-40,40,14,36,'@',7),R(-34,38,28,13,'@',6),R(26,52,14,38,'@',7),R(6,50,30,13,'@',6)]],
 cogumelo:['#e5533d',[R(-9,0,18,30,'#fff2dc',6),P('@',[-36,26],[-30,46],[-14,58],[14,58],[30,46],[36,26]),C(-12,42,5,'#fff'),C(11,46,6,'#fff'),C(22,33,4,'#fff')]],
 tronco:['#9a6a42',[R(-46,0,92,28,'@',12),C(40,14,13,'#dcb98a'),C(40,14,6,'@')]],
 nuvem:['#ffffff',[C(-26,16,18,'@'),C(26,16,18,'@'),C(0,28,25,'@'),{...R(-26,0,52,22,'@'),sb:1}]],
 planeta:['#e09a5a',[C(0,40,38,'@'),L('#f6d9a8',7,[-62,28],[62,54]),C(-12,52,7,'#c47c40'),C(14,28,9,'#c47c40')]],
 estalagmite:['#7d7488',[P('@',[-34,0],[-20,40],[-10,22],[4,84],[18,30],[24,46],[36,0])]],
 estalactite:['#7d7488',[P('@',[-40,90],[-26,48],[-14,72],[2,0],[16,64],[26,38],[40,90])]],
 alga:['#3a9b62',[L('@',9,[-14,0],[-22,26],[-10,50],[-20,78]),L('@',9,[8,0],[18,30],[6,58],[16,96])]],
 coral:['#f07a7a',[L('@',11,[0,0],[0,34],[-22,62]),L('@',11,[0,30],[20,58],[18,78]),L('@',9,[-12,48],[-34,46])]],
 peixe:['#ffa63d',[P('@',[-24,16],[-46,32],[-46,0]),P('@',[-28,16],[-10,31],[14,30],[32,16],[14,2],[-10,1]),R(-2,3,7,26,'#fff'),C(18,20,3.4,TINTA)]],
 loja:['#6fb7a8',[R(-85,0,170,120,'@'),R(-85,120,170,34,TINTA),T(0,137,22,'#fff'),R(-72,14,84,62,V,2),R(28,0,44,82,M,3),C(64,40,3,'#ffd23f'),...n(7).map(i=>P(i%2?'#fff':'#e5533d',[-91+i*26,86],[-65+i*26,86],[-68+i*25,112],[-85+i*24,112]))]],
 conversivel:['#e5533d',[P('@',[-84,14],[-86,44],[-30,46],[-26,34],[24,34],[30,48],[82,42],[86,14]),L(V,5,[30,48],[20,74]),R(-8,34,6,22,'#2a3040'),...rd(-52),...rd(52),C(82,34,4,'#ffe58a')]],
 onibus:['#ffc23a',[R(-110,14,220,96,'@',10),...n(5).map(i=>R(-98+i*36,62,28,32,V,3)),R(84,22,20,72,V,3),R(-110,44,220,7,'#2a3040'),...rd(-68,17),...rd(66,17)]],
 moto:['#2b7de0',[...rd(-36,18),...rd(38,18),P('@',[-40,30],[-30,48],[4,46],[20,54],[30,36],[4,24],[-18,24]),L(CI,5,[38,18],[24,64],[14,68]),R(-36,46,38,8,'#2a3040',4)]],
 bicicleta:['#2f9a5b',[...[-32,34].flatMap(x=>[{...C(x,18,18,'#2a3040'),oco:1}]),L('@',5,[-32,18],[-8,46],[24,46],[2,18],[-32,18]),L('@',5,[2,18],[-12,54]),L('@',5,[34,18],[22,60],[32,64]),R(-22,53,22,5,'#2a3040',2)]],
 semaforo:['#465066',[R(-4,0,8,96,'@'),R(-15,92,30,70,'#2a3040',6),C(0,148,8,'#e5533d'),C(0,127,8,'#ffd23f'),C(0,106,8,'#3fbf6a')]],
 neon:['#ff4fa3',[R(-4,0,8,90,CI),R(-62,86,124,46,'#1c1f3a',8),{...R(-57,91,114,36,'@',6),sb:1},{...R(-53,95,106,28,'#1c1f3a',4),sb:1},T(0,109,20,'@')]],
 hidrante:['#e5533d',[R(-13,0,26,38,'@',4),R(-17,0,34,8,'@',2),C(0,40,12,'@'),R(-22,18,44,10,'@',4)]],
 lixeira:['#6b7a8f',[P('@',[-20,44],[-16,0],[16,0],[20,44]),R(-24,44,48,8,'@',3)]],
 fonte:['#b3bac4',[R(-64,0,128,20,'@',6),{...R(-56,15,112,7,'#5db8e8',3),sb:1},R(-7,20,14,42,'@'),R(-28,58,56,9,'@',4),L('#8fd4f5',4,[0,68],[-16,84],[-32,60]),L('#8fd4f5',4,[0,68],[16,84],[32,60])]],
 escorregador:['#ffc23a',[R(-48,0,7,96,CI),R(-22,0,7,96,CI),...n(5).map(i=>R(-46,14+i*17,26,5,CI)),P('@',[-26,96],[-14,96],[46,16],[72,12],[72,2],[40,6])]],
 geladeira:['#e6ecf2',[R(-27,0,54,126,'@',6),R(-27,78,54,3,TINTA),R(-20,88,5,22,CI,2),R(-20,46,5,24,CI,2)]],
 fogao:['#f2f4f7',[R(-32,0,64,62,'@',3),R(-24,10,48,32,'#2a3040',3),R(-32,62,64,6,CI),...n(4).map(i=>C(-20+i*13,52,3.4,'#2a3040')),R(-22,68,26,16,'#e5533d',3)]],
 pia:['#d7b98e',[R(-52,0,104,54,'@',2),R(-56,54,112,7,'#e6ecf2',2),R(-3,6,3,42,TINTA),L(CI,5,[0,60],[0,84],[16,84],[16,74])]],
 vaso:['#c96a4a',[P('@',[-17,30],[-12,0],[12,0],[17,30]),L('#3f9b57',6,[0,30],[-18,58]),L('#3f9b57',6,[0,30],[2,70]),L('#3f9b57',6,[0,30],[20,56])]],
 tapete:['#c0563f',[P('@',[-86,-14],[-70,2],[70,2],[86,-14]),P('#ffd9a0',[-66,-10],[-58,-2],[58,-2],[66,-10])]],
 relogio:['#ffffff',[C(0,24,24,'@'),L(TINTA,3.4,[0,24],[0,39]),L(TINTA,3.4,[0,24],[11,20]),C(0,24,2.6,TINTA)]],
 espelho:['#ffd23f',[R(-26,0,52,96,'@',24),R(-20,6,40,84,'#d8eef8',19),L('#ffffff',4,[-9,44],[7,72])]],
 piano:['#2a3040',[R(-52,0,104,84,'@',4),R(-58,40,116,10,'#fff',2),...n(9).map(i=>R(-50+i*12,44,6,6,TINTA)),R(-40,0,8,40,'@'),R(-22,60,44,18,'#4a546e',2)]],
 escada:['#b98a5e',n(6).map(i=>R(-60+i*20,0,120-i*20,(i+1)*17,'@'))],
 balcao:['#a8703f',[R(-85,0,170,54,'@',2),R(-91,54,182,9,'#dcb98a',2),...n(4).map(i=>R(-76+i*40,9,32,36,'#8a5a34',2))]],
 maca:['#ffffff',[R(-72,30,144,14,'#8fc6e0',5),R(-72,42,40,12,'@',5),R(-74,28,6,46,CI),R(-58,8,5,24,CI),R(52,8,5,24,CI),C(-55,6,6,'#2a3040'),C(55,6,6,'#2a3040'),R(-10,42,78,8,'@',3)]],
 bancada:['#dfe6ec',[R(-75,46,150,8,'@',2),R(-68,0,8,46,CI),R(60,0,8,46,CI),P('#7fd0a0',[-46,54],[-20,54],[-29,74],[-29,88],[-37,88],[-37,74]),R(4,54,10,30,'#f07a9a',4),R(20,54,10,24,'#7fb7f0',4),R(36,54,10,34,'#ffd23f',4)]],
 frasco:['#7fd0a0',[P('@',[-22,0],[22,0],[7,32],[7,52],[-7,52],[-7,32]),C(-4,10,4,'#ffffff90'),C(7,16,3,'#ffffff90')]],
 cofre:['#7a8699',[R(-38,0,76,80,'@',5),R(-30,8,60,64,'#929db0',3),C(0,40,15,'#cfd6de'),L(TINTA,3,[-15,40],[15,40]),L(TINTA,3,[0,25],[0,55])]],
 maquina:['#8f6fd0',[R(-60,0,120,92,'@',6),C(-28,58,18,V),R(8,44,40,30,'#1c2b3a',3),L('#5cf08a',3,[12,58],[22,58],[27,68],[33,50],[38,58],[46,58]),...n(3).map(i=>C(14+i*14,26,5,['#e5533d','#ffd23f','#3fbf6a'][i])),R(-40,92,14,28,CI)]],
 painel:['#465680',[P('@',[-85,0],[-85,44],[-68,64],[68,64],[85,44],[85,0]),R(-60,34,50,24,'#0f2036',3),L('#5cf0e0',3,[-56,44],[-44,50],[-32,40],[-16,52]),...n(5).map(i=>C(6+i*13,46,4.4,['#e5533d','#ffd23f','#3fbf6a','#7fc4e8','#ff4fa3'][i]))]],
 robo:['#9fb0c4',[R(-22,14,44,40,'@',6),R(-18,58,36,30,'@',7),C(-7,74,4.4,'#3fd0f0'),C(8,74,4.4,'#3fd0f0'),L(CI,3.4,[0,88],[0,100]),C(0,102,4,'#e5533d'),R(-18,0,12,14,CI),R(6,0,12,14,CI),R(-9,28,18,12,'#ffd23f',2)]],
 servidor:['#2a3040',[R(-28,0,56,130,'@',3),...n(6).flatMap(i=>[R(-22,8+i*20,44,14,'#465066',2),C(14,15+i*20,2.6,i%2?'#3fbf6a':'#ffd23f')])]],
 torre:['#aeb6c2',[R(-34,0,68,190,'@'),...n(3).map(i=>R(-42+i*30,190,22,18,'@')),R(-42,180,84,12,'@'),R(-9,110,18,34,'#3a4256',9),R(-14,0,28,46,M,14)]],
 trono:['#8c3f5e',[R(-32,0,64,44,'#ffd23f',3),R(-28,36,56,94,'#ffd23f',10),R(-20,42,40,76,'@',8),R(-38,40,12,22,'#ffd23f',4),R(26,40,12,22,'#ffd23f',4),C(0,134,7,'#e5533d')]],
 tocha:['#ff8a2a',[R(-4,0,8,38,M),R(-8,34,16,8,CI),P('@',[-10,42],[-7,58],[0,74],[8,58],[10,42]),P('#ffe05a',[-5,42],[0,60],[5,42])]],
 bau:['#a8662f',[R(-36,0,72,30,'@',2),P('@',[-36,30],[-32,48],[32,48],[36,30]),R(-36,27,72,6,'#ffd23f'),R(-7,20,14,16,'#ffd23f',2),C(0,28,2.6,TINTA)]],
 espada:['#dfe6ec',[P('@',[-5,26],[-5,88],[0,100],[5,88],[5,26]),R(-17,20,34,7,'#ffd23f',2),R(-4,2,8,18,M)]],
 tenda:['#e0a04a',[P('@',[-80,0],[0,96],[80,0]),P('#6b4326',[-20,0],[0,56],[20,0]),L(M,4,[0,96],[0,108])]],
 ponte:['#a9774a',[P('@',[-120,8],[-60,30],[60,30],[120,8],[120,-4],[60,18],[-60,18],[-120,-4]),...n(5).map(i=>R(-84+i*40,18,6,38,'@')),L('@',6,[-84,54],[84,54])]],
 lapide:['#9aa3ad',[R(-24,0,48,62,'@',18),T(0,38,15,TINTA),R(-32,0,64,8,'@',2)]],
 abobora:['#f08a2a',[C(-14,20,18,'@'),C(14,20,18,'@'),C(0,20,20,'@'),R(-3,38,7,11,'#3f9b57',2),P(TINTA,[-14,24],[-4,24],[-9,33]),P(TINTA,[4,24],[14,24],[9,33]),P(TINTA,[-14,15],[14,15],[7,7],[-7,7])]],
 fantasma:['#f4f7ff',[P('@',[-26,0],[-26,52],[-18,70],[0,78],[18,70],[26,52],[26,0],[14,10],[4,0],[-6,10],[-16,0]),C(-7,50,4.4,TINTA),C(9,50,4.4,TINTA),C(1,37,4.4,TINTA)]],
 portal:['#8a5cf0',[O(0,64,62,'#8a5cf033'),C(0,64,48,'@'),C(0,64,35,'#b79bff'),C(0,64,21,'#e5daff')]],
 caldeirao:['#3a4256',[C(0,28,28,'@'),R(-32,42,64,9,'@',4),{...R(-26,45,52,7,'#6fe08a',3),sb:1},C(-10,58,5,'#6fe08a'),C(9,64,6,'#6fe08a'),R(-20,0,7,8,'@'),R(13,0,7,8,'@')]],
 ufo:['#a8b6cc',[P('#9fe8d8',[-24,30],[-16,50],[0,57],[16,50],[24,30]),P('@',[-66,20],[-36,34],[36,34],[66,20],[30,6],[-30,6]),...n(4).map(i=>C(-36+i*24,20,4.4,'#ffe58a'))]],
 aviao:['#f2f4f7',[P('@',[-80,22],[-66,34],[56,36],[82,22],[62,10],[-58,10]),P('#e5533d',[-80,24],[-92,60],[-72,60],[-54,32]),P('#cfd6de',[-14,18],[-40,-12],[-20,-12],[20,18]),...n(5).map(i=>C(-34+i*19,26,4.4,'#7fc4e8'))]],
 cristalgigante:['#5fe0ff',[R(-37,0,74,10,'#8d93a6',3),R(-27,10,54,9,'#a7adc0',3),P('#b8f2ff',[-22,18],[-36,40],[-27,58],[-14,40],[-12,18]),P('#8feaff',[14,18],[16,42],[30,66],[38,38],[24,18]),P('@',[-9,24],[-24,52],[-24,108],[0,150],[24,108],[24,52],[9,24]),P('#d8fbff',[-9,24],[-24,52],[-24,108],[0,150],[-8,104],[-8,52])]],
 cristal:['#6fd6f0',[P('@',[-12,0],[-16,52],[0,82],[16,52],[12,0]),P('#b8eefa',[-38,0],[-36,26],[-26,42],[-15,24],[-14,0]),P('#b8eefa',[14,0],[17,32],[28,52],[38,30],[36,0])]],
 celeiro:['#c0463a',[P('@',[-85,0],[-85,82],[-52,122],[0,142],[52,122],[85,82],[85,0]),R(-30,0,60,66,'#fff',2),R(-25,0,50,61,'@'),L('#fff',5,[-25,0],[25,61]),L('#fff',5,[25,0],[-25,61]),R(-13,88,26,22,'#fff',2)]],
 moinho:['#efe3cd',[P('@',[-34,0],[-22,124],[22,124],[34,0]),P('#b5473c',[-28,124],[28,124],[0,156]),R(-12,0,24,40,M,3)]],
 feno:['#e8c04f',[C(0,30,30,'@'),C(0,30,20,'#d6a93a'),C(0,30,10,'@')]],
 vaca:['#ffffff',[R(-46,26,82,42,'@',14),C(-20,52,10,TINTA),C(12,44,12,TINTA),...[-38,-22,14,28].map(x=>R(x,0,9,30,'@',2)),R(28,50,34,30,'@',10),R(44,48,22,16,'#f7b6cb',7),C(46,70,2.6,TINTA),L(TINTA,3,[-46,60],[-56,36])]],
 galinha:['#ffffff',[C(0,22,17,'@'),C(15,38,9,'@'),P('#ffa63d',[23,40],[32,36],[23,34]),P('#e5533d',[10,46],[14,54],[18,48],[22,53],[21,44]),C(17,40,1.8,TINTA),L('#ffa63d',3,[-3,6],[-3,0]),L('#ffa63d',3,[5,6],[5,0]),P('@',[-14,26],[-28,42],[-10,36])]],
 presente:['#e8476a',[R(-24,0,48,40,'@',2),R(-5,0,10,40,'#ffd23f'),R(-27,34,54,10,'@',2),R(-5,34,10,10,'#ffd23f'),C(-9,50,8,'#ffd23f'),C(9,50,8,'#ffd23f')]],
 balao:['#e5533d',[P('@',[-16,46],[-46,86],[-44,122],[-24,146],[0,152],[24,146],[44,122],[46,86],[16,46]),P('#ffd23f',[-7,46],[-18,88],[-10,150],[10,150],[18,88],[7,46]),R(-14,8,28,22,M,3),L(TINTA,2.4,[-13,30],[-16,46]),L(TINTA,2.4,[13,30],[16,46])]],
 baloes:['#e8476a',[L(TINTA,2,[0,0],[-18,72]),L(TINTA,2,[0,0],[16,78]),L(TINTA,2,[0,0],[0,96]),C(-20,88,16,'@'),C(19,94,16,'#2b7de0'),C(0,112,16,'#ffd23f')]],
 trofeu:['#ffd23f',[R(-18,0,36,10,M,2),R(-5,10,10,18,'@'),P('@',[-22,64],[-18,36],[-6,26],[6,26],[18,36],[22,64]),L('@',5,[-20,58],[-33,54],[-20,40]),L('@',5,[20,58],[33,54],[20,40])]],
 holofote:['#fff3b8',[{...P('#fff3b840',[-10,170],[10,170],[66,-16],[-66,-16]),sb:1},P(CI,[-16,166],[16,166],[10,190],[-10,190])]],
 caixadesom:['#2a3040',[R(-30,0,60,104,'@',4),C(0,34,21,'#5f6d8c'),C(0,34,9,'@'),C(0,78,12,'#5f6d8c'),C(0,78,5,'@')]],
 microfone:['#465066',[R(-16,0,32,5,'@',2),R(-2,4,4,80,'@'),C(0,90,8,'#2a3040')]],
 rodagigante:['#e8476a',[P(CI,[-8,100],[8,100],[46,0],[34,0],[0,86],[-34,0],[-46,0]),{...C(0,104,78,'@'),oco:1},...n(8).map(i=>L('@',3,[0,104],[78*Math.cos(i*.785),104+78*S(i*.785)])),...n(8).map(i=>C(78*Math.cos(i*.785),104+78*S(i*.785),11,['#ffd23f','#2b7de0','#3fbf6a','#e5533d'][i%4])),C(0,104,9,'@')]]
}})());
const LUZ={cristalgigante:[0,88,230,'110,225,255'],poste:[28,140,150,'255,232,150'],fogueira:[0,30,180,'255,160,70'],abajur:[0,96,150,'255,220,140'],tocha:[0,56,150,'255,160,70'],neon:[0,108,140,'255,90,180'],portal:[0,64,170,'160,120,255'],cristal:[0,40,120,'110,220,250'],caldeirao:[0,50,110,'110,240,150'],holofote:[0,60,170,'255,245,200'],ufo:[0,20,120,'160,255,230'],janela:[0,30,70,'255,225,150'],tv:[0,55,80,'130,200,255'],computador:[0,34,70,'130,200,255'],semaforo:[0,128,60,'255,210,90'],painel:[0,46,100,'100,230,230'],lua:[0,30,120,'255,243,196'],carro:[84,34,90,'255,232,150'],abobora:[0,20,70,'255,160,70']};
const ANIMS=['parado','flutuar','girar','balançar','pulsar','tremer','cruzar'];

Object.assign(CEUS,{aurora:['#0f1c44','#1f6a72'],rosa:['#f7a8c4','#ffe3d3'],vermelho:['#4a1420','#c9452f'],submarino:['#0d4f8c','#2fa4c4']});
Object.assign(CHAOS,{metal:'#76839a',madeira:'#a8703f',lama:'#7a5b40',lava:'#3a2a30',tapete:'#9c3f52',ladrilho:'#e2e6ea',fundodomar:'#dcc48e'});
FUNDOS.push('colinas','dunas','submarino','caverna','vulcão','plateia','nave','castelo','ruínas');
CLIMAS.push('tempestade','folhas','vagalumes','neblina','cinzas','bolhas','brilhos');
const FILTROS=['nenhum','antigo','preto e branco','sonho','terror','quente','frio'],TRANS=['fade','corte','deslizar','círculo','clarão'],LUZES=['auto','normal','noite','penumbra'];
Object.assign(PRESETS,{
 deserto:{ceu:'dia',chao:'areia',fundo:'dunas',clima:'limpo',pecas:[q('cacto',12,0,1.1),q('cacto',88,0,.8),q('pedra',74),q('caixa',30,0,.6)]},
 fundodomar:{ceu:'submarino',chao:'fundodomar',fundo:'submarino',clima:'bolhas',pecas:[q('alga',10,0,1.2),q('coral',24),q('bau',80),q('alga',92),{...q('peixe',40,150),anim:'cruzar'},{...q('peixe',70,95,.7,'#5b7fd0'),anim:'flutuar'}]},
 caverna:{ceu:'noite',chao:'pedra',fundo:'caverna',clima:'vagalumes',luz:'penumbra',pecas:[q('estalactite',22,175),q('estalactite',70,185),q('estalagmite',10),q('cristal',84),q('cristal',28,0,.6,'#b98af5'),q('tocha',52,55)]},
 vulcao:{ceu:'vermelho',chao:'lava',fundo:'vulcão',clima:'cinzas',pecas:[q('pedra',12,0,1.4,'#4a3a42'),q('pedra',86,0,1.8,'#4a3a42'),q('fogueira',74),q('fogueira',26,0,.7)]},
 cemiterio:{ceu:'noite',chao:'grama',fundo:'colinas',clima:'neblina',filtro:'terror',pecas:[q('lapide',14,0,1,null,'RIP'),q('lapide',30,0,.8,null,'RIP'),q('lapide',86,0,1.1,null,'RIP'),{...q('fantasma',72,60,.9),anim:'flutuar'},q('abobora',42,0,.7),q('lua',12,205)]},
 fazenda:{ceu:'amanhecer',chao:'grama',fundo:'colinas',clima:'nuvens',pecas:[q('celeiro',18,0,1.05),q('moinho',88),q('vaca',70),q('galinha',42),q('feno',58),q('cerca',94)]},
 cozinha:{ceu:'dia',chao:'ladrilho',fundo:'parede',clima:'limpo',corParede:'#d8ece4',pecas:[q('geladeira',9),q('fogao',26),q('pia',46),q('janela',46,98),q('mesa',82),q('vaso',82,52,.6),q('relogio',66,120)]},
 restaurante:{ceu:'noite',chao:'madeira',fundo:'parede',clima:'limpo',corParede:'#b5545a',luz:'penumbra',pecas:[q('mesa',15),q('cadeira',4),q('mesa',85),q('cadeira',74),q('quadro',30,115),q('janela',62,80),q('abajur',50,0,1.1),q('tapete',50)]},
 escritorio:{ceu:'dia',chao:'tapete',fundo:'parede',clima:'limpo',corParede:'#dde3ea',pecas:[q('mesa',18),q('computador',18,52),q('cadeira',6),q('mesa',84),q('computador',84,52),q('janela',50,80,1.3),q('servidor',95),q('vaso',34)]},
 hospital:{ceu:'dia',chao:'ladrilho',fundo:'parede',clima:'limpo',corParede:'#d9eef2',pecas:[q('maca',20),q('maquina',42,0,.8),q('porta',72),q('relogio',56,125),q('janela',90,75)]},
 laboratorio:{ceu:'noite',chao:'metal',fundo:'parede',clima:'limpo',corParede:'#a9bccb',pecas:[q('bancada',20),q('maquina',84),q('servidor',64),q('lousa',30,112,.7,null,'E = mc²'),q('frasco',46,0,.8)]},
 palco:{ceu:'noite',chao:'madeira',fundo:'plateia',clima:'brilhos',luz:'penumbra',pecas:[q('holofote',26,40,1.1),q('holofote',50,40,1.1),q('holofote',74,40,1.1),q('caixadesom',8),q('caixadesom',92),q('piano',84)]},
 nave:{ceu:'espaco',chao:'metal',fundo:'nave',clima:'limpo',pecas:[q('painel',18),q('painel',84),q('robo',62),q('servidor',4)]},
 masmorra:{ceu:'noite',chao:'pedra',fundo:'caverna',clima:'limpo',luz:'penumbra',pecas:[q('tocha',18,75),q('tocha',82,75),q('porta',50,0,1.1),q('bau',90),q('caixa',10)]},
 tronoreal:{ceu:'dia',chao:'tapete',fundo:'castelo',clima:'limpo',pecas:[q('trono',50,0,1.15),q('tocha',22,80),q('tocha',78,80),q('bandeira',10),q('bandeira',90,0,1,'#2b7de0')]},
 ruinas:{ceu:'tarde',chao:'terra',fundo:'ruínas',clima:'folhas',pecas:[q('pedra',12,0,1.3),q('pedra',88,0,1.1),q('arbusto',78),q('bau',28),q('cristal',94,0,.7)]},
 festa:{ceu:'dia',chao:'madeira',fundo:'parede',clima:'brilhos',corParede:'#f9d6e4',pecas:[q('mesa',50),q('bolo',50,52),{...q('baloes',14,20),anim:'balançar'},{...q('baloes',86,20),anim:'balançar'},q('presente',72),q('presente',28,0,.8,'#2b7de0'),q('caixadesom',95,0,.8)]},
 parquinho:{ceu:'dia',chao:'grama',fundo:'cidade',clima:'nuvens',pecas:[q('rodagigante',82,0,1.1),q('escorregador',18),q('banco',46),q('arvore',5),{...q('balao',50,170,.7),anim:'flutuar'}]},
 comercio:{ceu:'dia',chao:'rua',fundo:'cidade',clima:'nuvens',pecas:[q('loja',16,0,1,null,'PADARIA'),q('loja',84,0,1,'#8fa8e0','LIVROS'),q('semaforo',38),q('hidrante',62),{...q('carro',50,-34,.9),anim:'cruzar',frente:true}]},
 neonnoite:{ceu:'noite',chao:'rua',fundo:'cidade',clima:'chuva',pecas:[q('predio',9),q('neon',30,0,1,null,'BAR 24H'),q('neon',70,0,1.1,'#3fd0f0','HOTEL'),q('predio',92),q('moto',56)]}});
Object.assign(NOMEPRE,{deserto:'Deserto',fundodomar:'Fundo do mar',caverna:'Caverna',vulcao:'Vulcão',cemiterio:'Cemitério',fazenda:'Fazenda',cozinha:'Cozinha',restaurante:'Restaurante',escritorio:'Escritório',hospital:'Hospital',laboratorio:'Laboratório',palco:'Show no palco',nave:'Nave espacial',masmorra:'Masmorra',tronoreal:'Sala do trono',ruinas:'Ruínas',festa:'Festa',parquinho:'Parquinho',comercio:'Rua de lojas',neonnoite:'Noite neon'});

var fundoExtra=function(g,W,H,n,ch,of,esc,t){const cor=(c)=>g.fillStyle=c,onda=(c,b,a,f)=>{cor(c);g.beginPath();g.moveTo(0,ch);for(let x=0;x<=W;x+=16)g.lineTo(x,ch-b-a*f(x+of));g.lineTo(W,ch);g.fill()},f=n.fundo;
 if(n.ceu==='aurora'){for(let k=0;k<3;k++){g.fillStyle=['#5cf0b033','#6fd6f030','#a07cf02c'][k];g.beginPath();for(let x=0;x<=W;x+=24)g.lineTo(x,H*(.13+k*.07)+S(x/150+t*.5+k)*26);for(let x=W;x>=0;x-=24)g.lineTo(x,H*(.32+k*.07)+S(x/170+t*.4+k)*34);g.fill()}}
 if(f==='colinas'){onda(esc?'#26365e':'#a8d08a',70,60,x=>S(x/190)*.6+S(x/77)*.3+.5);onda(esc?'#1d2c4d':'#86bd6c',18,58,x=>S(x/230+2)*.7+.5)}
 if(f==='dunas'){onda(esc?'#4a4568':'#f3cf8c',60,80,x=>Math.abs(S(x/260)));onda(esc?'#3c3858':'#e6b96c',12,72,x=>Math.abs(S(x/210+1)))}
 if(f==='submarino'){g.fillStyle='#ffffff12';for(let i=0;i<6;i++){const x=W*(i/5)+S(t*.4+i)*30;g.beginPath();g.moveTo(x-20,0);g.lineTo(x+30,0);g.lineTo(x+110,ch);g.lineTo(x-90,ch);g.fill()}onda('#17649a',30,90,x=>Math.abs(S(x/130)));onda('#12507e',6,60,x=>Math.abs(S(x/90+1)));g.fillStyle='#0f4470';for(let i=0;i<7;i++){const d=i%2?1:-1,x=((azar(i)*W+t*22*d-of)%(W+60)+W+60)%(W+60)-30,y=ch*(.18+azar(i+9)*.5);g.beginPath();g.ellipse(x,y,14,6,0,0,PI2);g.moveTo(x-12*d,y);g.lineTo(x-23*d,y-7);g.lineTo(x-23*d,y+7);g.fill()}}
 if(f==='caverna'){cor('#3a3550');g.fillRect(0,0,W,ch);cor('#4b4562');for(let i=0;i<26;i++){g.beginPath();g.ellipse(azar(i)*W,azar(i+50)*ch,40+azar(i+7)*60,18+azar(i+8)*26,0,0,PI2);g.fill()}cor('#28243a');g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=40)g.lineTo(x,40+azar(Math.floor((x+of)/40))*70);g.lineTo(W,0);g.fill();onda('#2f2a42',8,60,x=>azar(Math.floor(x/48)))}
 if(f==='vulcão'){const x=W*.5-of*.3,y=ch-270;cor('#ff7a2a');g.globalAlpha=.25+.1*S(t*3);g.beginPath();g.arc(x,y,130,0,PI2);g.fill();g.globalAlpha=1;cor('#4d2b35');g.beginPath();g.moveTo(x-360,ch);g.lineTo(x-64,y);g.lineTo(x-30,y+16);g.lineTo(x+26,y+10);g.lineTo(x+64,y);g.lineTo(x+360,ch);g.fill();cor('#ff6a2a');g.beginPath();g.moveTo(x-34,y+14);g.lineTo(x+28,y+9);g.lineTo(x+44,ch-110);g.lineTo(x+20,ch-150);g.lineTo(x-6,ch-50);g.lineTo(x-20,ch-170);g.fill();for(let i=0;i<12;i++){const k=(t*.7+azar(i))%1;cor(i%2?'#ffb03a':'#ff6a2a');g.beginPath();g.arc(x+(azar(i+4)-.5)*260*k,y-170*Math.sin(k*2.4),5-3*k,0,PI2);g.fill()}onda('#382028',4,50,x=>Math.abs(S(x/80)))}
 if(f==='plateia'){cor('#2a1c44');g.fillRect(0,0,W,ch);for(const[a,b]of[[0,.13],[.87,1]]){cor('#a02c48');g.fillRect(a*W,0,(b-a)*W,ch);cor('#7e2039');for(let x=a*W+8;x<b*W;x+=30)g.fillRect(x,0,12,ch)}cor('#a02c48');for(let x=0;x<W;x+=90){g.beginPath();g.arc(x+45,0,56,0,Math.PI);g.fill()}for(let i=0;i<4;i++){g.fillStyle=['#ff4fa326','#3fd0f026','#ffd23f26','#8a5cf026'][i];const x=W*(.26+i*.16),d=S(t*1.3+i*1.7)*190;g.beginPath();g.moveTo(x-8,0);g.lineTo(x+8,0);g.lineTo(x+d+80,ch);g.lineTo(x+d-80,ch);g.fill()}}
 if(f==='nave'){cor('#5b6b86');g.fillRect(0,0,W,ch);g.save();g.beginPath();g.roundRect(W*.2,H*.12,W*.6,H*.36,40);g.clip();cor('#090b1e');g.fillRect(0,0,W,H);cor('#fff');for(let i=0;i<70;i++){const x=((azar(i)*W-t*(20+azar(i+2)*90))%W+W)%W;g.fillRect(x,azar(i+30)*H*.5,2+azar(i+2)*10,2)}cor('#e09a5a');g.beginPath();g.arc(W*.66,H*.4,74,0,PI2);g.fill();g.restore();g.strokeStyle='#37435a';g.lineWidth=9;g.beginPath();g.roundRect(W*.2,H*.12,W*.6,H*.36,40);g.stroke();g.lineWidth=3;g.beginPath();for(let x=60;x<W;x+=150){g.moveTo(x,0);g.lineTo(x,ch)}g.globalAlpha=.35;g.stroke();g.globalAlpha=1;cor('#37435a');g.fillRect(0,ch-14,W,14)}
 if(f==='castelo'){cor('#8d8799');g.fillRect(0,0,W,ch);cor('#7e788c');for(let y=0;y<ch;y+=36)for(let x=(y/36%2)*40-(of%80);x<W;x+=80)g.fillRect(x+2,y+2,75,31);for(let i=0;i<4;i++){const x=W*(.14+i*.24);cor('#8fd0f2');g.beginPath();g.roundRect(x-24,H*.16,48,150,24);g.fill();g.strokeStyle='#55506a';g.lineWidth=6;g.stroke()}cor('#a02c48');g.fillRect(0,0,W,24)}
 if(f==='ruínas'){onda(esc?'#2a3358':'#c98f7a',40,70,x=>S(x/210)*.5+.6);for(let i=0;i<7;i++){const x=i*W/5.5-of,a=110+azar(i+3)*150;cor(esc?'#3a4468':'#d9bfa4');g.fillRect(x,ch-a,34,a);cor(esc?'#4a5478':'#ead5bd');g.fillRect(x-7,ch-a,48,14);g.fillRect(x-5,ch-14,44,14);if(i%3===0)g.fillRect(x-7,ch-a-16,W/5.5+40,18)}}}
const clima1=clima;clima=function(g,W,H,n,t){const c=n.clima;if(c==='brilhos'){g.fillStyle='#fff3b8';for(let i=0;i<26;i++){g.globalAlpha=Math.max(0,S(t*2+i*2.4));const x=azar(i)*W,y=azar(i+40)*H*.7,r=5;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+1.6,y-1.6);g.lineTo(x+r,y);g.lineTo(x+1.6,y+1.6);g.lineTo(x,y+r);g.lineTo(x-1.6,y+1.6);g.lineTo(x-r,y);g.lineTo(x-1.6,y-1.6);g.fill()}g.globalAlpha=1;return}
 if(n.fundo==='parede'||FDENTRO.has(n.fundo))return;clima1(g,W,H,c==='tempestade'?{...n,clima:'chuva'}:n,t);
 if(c==='tempestade'){const k=t%4.3;if(k<.12||(k>.2&&k<.27)){g.fillStyle='#ffffff66';g.fillRect(0,0,W,H)}}
 if(c==='folhas')for(let i=0;i<26;i++){const x=((azar(i)*W+t*(60+azar(i+2)*60)+S(t*2+i)*24)%(W+40))-20,y=(azar(i+20)*H+t*(34+azar(i+4)*40))%H;g.save();g.translate(x,y);g.rotate(t*2+i);g.fillStyle=['#e08a3a','#c9563a','#e8b84a'][i%3];g.beginPath();g.ellipse(0,0,8,4,0,0,PI2);g.fill();g.restore()}
 if(c==='vagalumes')for(let i=0;i<24;i++){const x=azar(i)*W+S(t*.7+i)*50,y=H*(.25+azar(i+9)*.55)+Math.cos(t*.9+i*2)*24,a=.25+.75*Math.abs(S(t*1.6+i));g.globalAlpha=a*.3;g.fillStyle='#e8ff7a';g.beginPath();g.arc(x,y,11,0,PI2);g.fill();g.globalAlpha=a;g.beginPath();g.arc(x,y,3,0,PI2);g.fill();g.globalAlpha=1}
 if(c==='neblina')for(let i=0;i<7;i++){const x=((azar(i)*W*1.4+t*(14+i*3))%(W*1.6))-W*.3;g.fillStyle='#e8eef52e';g.beginPath();g.ellipse(x,H*(.58+azar(i+5)*.36),300,38,0,0,PI2);g.fill()}
 if(c==='cinzas')for(let i=0;i<60;i++){const y=H-((azar(i)*H+t*(40+azar(i+5)*70))%(H+10)),x=azar(i+31)*W+S(t+i)*24;g.fillStyle=i%3?'#ffb03a':'#d9cfd0';g.globalAlpha=.8;g.fillRect(x,y,3+azar(i)*3,3+azar(i)*3)}g.globalAlpha=1;
 if(c==='bolhas'){g.strokeStyle='#d8f4ff';g.lineWidth=2;for(let i=0;i<34;i++){const y=H-((azar(i)*H+t*(50+azar(i+5)*60))%(H+20)),x=azar(i+31)*W+S(t*2+i)*9;g.globalAlpha=.7;g.beginPath();g.arc(x,y,3+azar(i+2)*8,0,PI2);g.stroke()}g.globalAlpha=1}};

// ===== EFEITOS =====
const EFEITOS={explosao:['Explosão',.9],fogos:['Fogos',1.8],confete:['Confete',2.6],coracoes:['Corações',2],estrelas:['Estrelas',1.4],raio:['Raio',.7],fumaca:['Fumaça',1.6],poeira:['Poeira',.8],agua:['Respingo',.9],notas:['Notas musicais',2.4],exclamacao:['Exclamação!',1],interrogacao:['Interrogação?',1.2],ideia:['Lâmpada',1.4],raiva:['Raiva',1.2],magico:['Aura mágica',2],luzdivina:['Luz divina',2.4],impacto:['Linhas de ação',.9],flash:['Clarão',.4],tremor:['Tremor',.9]};
function efeito(g,e,s,x,y,E,W,H){const p=lim(s/e.dur,0,1),N=e.tipo,cl=['#e5533d','#ffd23f','#3fbf6a','#2b7de0','#ff4fa3'],fim=1-suave(lim((p-.7)/.3,0,1));g.save();g.translate(x,y);g.scale(E,E);g.lineJoin=g.lineCap='round';
 const est=(r1,r2,n,a=0)=>{g.beginPath();for(let i=0;i<n*2;i++){const r=i%2?r2:r1,b=a+i*Math.PI/n;g.lineTo(Math.cos(b)*r,S(b)*r)}g.closePath()};
 if(N==='explosao'){const k=1-(1-Math.min(1,p*2.2))**3;g.globalAlpha=fim;[['#e5533d',62],['#ffa63d',46],['#fff0a0',28]].forEach(([c,r],i)=>{g.fillStyle=c;est(r*k*1.25,r*k*.78,11,i*.3+p);g.fill();if(!i){g.strokeStyle=TINTA;g.lineWidth=3;g.stroke()}});g.fillStyle='#6b6470';for(let i=0;i<9;i++){const a=i*.7;g.beginPath();g.arc(Math.cos(a)*78*k,S(a)*66*k-20*p,10*(1-p*.6),0,PI2);g.fill()}}
 if(N==='fogos')for(let j=0;j<3;j++){const q=(p*3-j*.8);if(q<0||q>1.5)continue;const k=1-(1-Math.min(1,q/1.1))**2;g.globalAlpha=lim(1.5-q,0,1);g.strokeStyle=cl[(j*2+1)%5];g.lineWidth=4;for(let i=0;i<14;i++){const a=i*PI2/14,cx=(j-1)*88,cy=-60-(j%2)*40;g.beginPath();g.moveTo(cx+Math.cos(a)*46*k*.7,cy+S(a)*46*k*.7+q*10);g.lineTo(cx+Math.cos(a)*52*k,cy+S(a)*52*k+q*12);g.stroke()}}
 if(N==='confete')for(let i=0;i<70;i++){const px=(azar(i)-.5)*W/E,py=-H*.9/E+((azar(i+7)*.6+p*1.5)*H/E);g.save();g.globalAlpha=fim;g.translate(px+S(s*3+i)*8,py);g.rotate(s*5+i);g.scale(1,Math.abs(S(s*6+i)));g.fillStyle=cl[i%5];g.fillRect(-4,-3,8,6);g.restore()}
 const cor=()=>{g.beginPath();g.moveTo(0,5);g.bezierCurveTo(-13,-5,-7,-14,0,-7);g.bezierCurveTo(7,-14,13,-5,0,5)};
 if(N==='coracoes')for(let i=0;i<9;i++){const k=(p*1.6-azar(i)*.6);if(k<0||k>1)continue;g.save();g.globalAlpha=1-k;g.translate((azar(i+3)-.5)*74+S(s*3+i)*5,-k*80);g.scale(.7+azar(i)*.8,.7+azar(i)*.8);g.fillStyle='#e8476a';cor();g.fill();g.strokeStyle=TINTA;g.lineWidth=2;g.stroke();g.restore()}
 if(N==='estrelas')for(let i=0;i<5;i++){const a=s*4+i*PI2/5;g.save();g.translate(Math.cos(a)*27,S(a)*8);g.globalAlpha=fim;g.fillStyle='#ffd23f';est(7,3,5,-1.57);g.fill();g.strokeStyle=TINTA;g.lineWidth=1.6;g.stroke();g.restore()}
 if(N==='raio'){g.globalAlpha=p<.15||(p>.25&&p<.7)?1:.2*fim;g.beginPath();[[14,-330],[-20,-190],[8,-196],[-26,-80],[4,-90],[-6,0],[34,-130],[6,-122],[38,-226],[14,-220],[40,-330]].forEach((k,i)=>i?g.lineTo(...k):g.moveTo(...k));g.closePath();g.fillStyle='#fff3a0';g.fill();g.strokeStyle='#ffb03a';g.lineWidth=4;g.stroke()}
 if(N==='fumaca'||N==='poeira')for(let i=0;i<10;i++){const k=N==='poeira'?p:lim(p*1.4-azar(i)*.4,0,1),a=N==='poeira'?(i%2?1:-1)*(12+azar(i)*44)*k:(azar(i)-.5)*44;g.globalAlpha=(1-k)*.8;g.fillStyle=N==='poeira'?'#d8c6a8':'#b7bcc6';g.beginPath();g.arc(a,-(N==='poeira'?12:84)*k-azar(i+2)*10,(9+azar(i+5)*11)*(.5+k),0,PI2);g.fill()}
 if(N==='agua')for(let i=0;i<14;i++){const a=(azar(i)-.5)*2.2,v=70+azar(i+3)*46;g.globalAlpha=fim;g.fillStyle='#5db8e8';g.beginPath();g.arc(S(a)*v*p,-v*p*1.7*(1.1-p),4.4,0,PI2);g.fill()}
 const txt=(c,x,y,f,cr)=>{g.font=`800 ${f}px "Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=5;g.strokeStyle='#fff';g.strokeText(c,x,y);g.fillStyle=cr;g.fillText(c,x,y)};
 if(N==='notas')for(let i=0;i<6;i++){const k=(s*.55+i/6)%1;g.globalAlpha=S(k*Math.PI)*fim;txt(i%2?'♪':'♫',(i%2?1:-1)*(16+k*28)+S(s*4+i)*5,-k*66,24,cl[i%5])}
 if(N==='exclamacao'||N==='interrogacao'){const k=Math.min(1,p*6)*(1+.12*S(s*14));g.globalAlpha=fim;g.scale(k,k);txt(N==='exclamacao'?'!':'?',0,-20,44,N==='exclamacao'?'#e5533d':'#2b7de0')}
 if(N==='ideia'){const k=Math.min(1,p*6);g.globalAlpha=fim;g.translate(0,-22);g.scale(k,k);g.strokeStyle='#ffd23f';g.lineWidth=3.4;for(let i=0;i<8;i++){const a=i*.785;g.beginPath();g.moveTo(Math.cos(a)*18,S(a)*18);g.lineTo(Math.cos(a)*25,S(a)*25);g.stroke()}g.fillStyle='#ffe05a';g.strokeStyle=TINTA;g.lineWidth=2.4;g.beginPath();g.arc(0,0,12,0,PI2);g.fill();g.stroke();g.fillStyle='#9aa3ad';g.fillRect(-5,11,10,8);g.strokeRect(-5,11,10,8)}
 if(N==='raiva'){g.globalAlpha=fim;g.strokeStyle='#d92d3a';g.lineWidth=5;const k=1+.15*S(s*16);g.scale(k,k);for(let i=0;i<4;i++){g.save();g.translate(18,-8);g.rotate(i*1.57);g.beginPath();g.moveTo(3,-11);g.quadraticCurveTo(3,-3,11,-3);g.stroke();g.restore()}}
 if(N==='magico')for(let i=0;i<18;i++){const k=(s*.7+azar(i))%1;g.globalAlpha=S(k*Math.PI)*fim;g.save();g.translate(S(i*2.4+s*2)*34,6-k*118);g.fillStyle=['#b79bff','#ffd23f','#6fd6f0'][i%3];est(6,2,4);g.fill();g.restore()}
 if(N==='luzdivina'){const k=Math.min(1,p*4)*fim;const q=g.createLinearGradient(0,-300,0,6);q.addColorStop(0,`rgba(255,246,190,${.85*k})`);q.addColorStop(1,`rgba(255,246,190,${.25*k})`);g.fillStyle=q;g.beginPath();g.moveTo(-22,-330);g.lineTo(22,-330);g.lineTo(58,6);g.lineTo(-58,6);g.fill()}
 g.restore();
 if(N==='impacto'){g.save();g.globalAlpha=.75*fim;g.fillStyle='#fff';for(let i=0;i<34;i++){const a=i*PI2/34+azar(Math.floor(s*14)+i)*.12,r=Math.min(W,H)*(.42+azar(i+Math.floor(s*14))*.18),b=W;g.beginPath();g.moveTo(W/2+Math.cos(a)*r,H/2+S(a)*r);g.lineTo(W/2+Math.cos(a-.03)*b,H/2+S(a-.03)*b);g.lineTo(W/2+Math.cos(a+.03)*b,H/2+S(a+.03)*b);g.fill()}g.restore()}
 if(N==='flash'){g.fillStyle=`rgba(255,255,255,${1-p})`;g.fillRect(-W,-H,W*3,H*3)}}
