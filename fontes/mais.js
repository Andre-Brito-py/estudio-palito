// ===== VERSÃO 4: muito mais ações, objetos e efeitos =====
BASE.maos=0;const s1=(s,f,a=1)=>a*S(s*f);
// chave: [rótulo, duração, emoção, segura, grupo, frase, reconhecedor, pose]
const MAIS={
 // locomoção
 saltitar:['Saltitar',2.2,'feliz',0,'Mover','saltita',/saltita/,(p,s,d)=>({...passo(d/95*PI2,34,60,40,30),up:Math.abs(S(d/95*PI2))*16,cab:s1(s,6,5)})],
 marchar:['Marchar',2.6,null,0,'Mover','marcha',/march(a|am|ando)\b/,(p,s,d)=>{const f=d/62*PI2,a=Math.max(0,S(f)),b=Math.max(0,-S(f));return{pE:62*a,cE:-64*a,pD:62*b,cD:-64*b,bE:-46*S(f),bD:46*S(f),aE:14,aD:14,lean:-3}}],
 mancar:['Mancar',2.8,'triste',0,'Mover','manca',/\bmanc(a|am|ando)\b/,(p,s,d)=>{const f=d/52*PI2;return{...passo(f,18,24,12,20),lean:12+9*S(f),up:0,cab:8,pD:9*S(f),cD:0}}],
 cambalear:['Cambalear',2.8,null,0,'Mover','cambaleia',/cambale|\btont[oa]\b/,(p,s,d)=>({...passo(d/58*PI2,22,30,30,20),lean:16*S(s*2.6),cab:18*S(s*3.3),bE:-50+20*S(s*3),bD:50+20*S(s*2.2)})],
 engatinhar:['Engatinhar',2.8,null,0,'Mover','engatinha',/engatinh/,(p,s,d)=>{const f=d/42*PI2;return{lean:80,cab:-54,pE:8+20*S(f),cE:-88,pD:8-20*S(f),cD:-88,bE:26-20*S(f),aE:4,bD:26+20*S(f),aD:4,maos:1}}],
 rastejar:['Rastejar',3,null,0,'Mover','rasteja',/rastej/,(p,s,d)=>{const f=d/40*PI2;return{rot:84,cab:-46,bE:128+26*S(f),aE:40,bD:128-26*S(f),aD:40,pE:12*S(f),cE:-34-22*S(f),pD:-12*S(f),cD:-34+22*S(f)}}],
 corridaninja:['Corrida ninja',1.3,'bravo',0,'Mover','corre como ninja',/corre como (um )?ninja|corrida ninja/,(p,s,d)=>({...passo(d/125*PI2,50,88,0,0),lean:32,cab:-22,bE:-78,aE:0,bD:-70,aD:0,up:Math.abs(S(d/125*PI2))*4})],
 andarrobo:['Andar robô',2.8,null,0,'Mover','anda como robô',/como (um )?robo/,(p,s,d)=>{const f=d/64*PI2,k=Math.sign(S(f))*Math.min(1,Math.abs(S(f))*2.6);return{pE:20*k,cE:-8,pD:-20*k,cD:-8,bE:-34*k,aE:90,bD:34*k,aD:90,cab:6*k}}],
 moonwalk:['Moonwalk',2.6,'feliz',0,'Mover','faz moonwalk',/moonwalk/,(p,s,d)=>{const f=d/60*PI2;return{pE:20*S(f),cE:-Math.max(0,S(f+1.6))*48,pD:-20*S(f),cD:-Math.max(0,-S(f+1.6))*48,lean:9,cab:9,bE:-14,bD:18,aD:20}}],
 patinar:['Patinar',2.4,'feliz',0,'Mover','patina',/\bpatin(a|am|ando)\b/,(p,s)=>({lean:22+4*S(s*3),pE:34*S(s*3.2),cE:-34,pD:-34*S(s*3.2),cD:-34,bE:-52*S(s*3.2),bD:52*S(s*3.2),cab:-14})],
 skate:['Andar de skate',2.4,'feliz',0,'Mover','anda de skate',/de skate/,(p,s)=>({lean:14+4*S(s*4),pE:32,cE:-58,pD:-6,cD:-34,bE:-62,aE:18,bD:66+8*S(s*4),aD:12,up:13+S(s*20)*.7,cab:-8})],
 pedalar:['Andar de bicicleta',2.8,'feliz',0,'Mover','anda de bicicleta',/bicicleta|\bpedal(a|am|ando)\b/,(p,s,d)=>{const f=s*7;return{lean:26,bE:66,aE:14,bD:62,aD:16,pE:52+22*S(f),cE:-58-20*Math.cos(f),pD:52-22*S(f),cD:-58+20*Math.cos(f),up:12,cab:-14}}],
 cavalgar:['Cavalgar',2.4,'feliz',0,'Mover','cavalga',/cavalg|a cavalo/,(p,s)=>({lean:9+5*S(s*13),pE:44,cE:-62,pD:52,cD:-66,bE:56,aE:28,bD:52,aD:32,up:46+5*Math.abs(S(s*6.5))})],
 estrelinha:['Dar estrela',1.3,'feliz',0,'Mover','dá uma estrelinha',/estrelinha/,p=>({rot:360*suave(p),bE:158,aE:0,bD:-158,aD:0,pE:36,cE:0,pD:-36,cD:0,maos:p>.18&&p<.82?1:0})],
 // corpo
 girar:['Rodopiar',1.6,'feliz',0,'Corpo','rodopia',/rodopi|pirueta/,(p,s)=>({bE:150,aE:-40,bD:150,aD:-40,pD:30,cD:-88,up:3})],
 bananeira:['Bananeira',2.4,'feliz',0,'Corpo','planta bananeira',/bananeira/,(p,s)=>({rot:180,bE:172,aE:4,bD:188,aD:-4,pE:-9+5*S(s*4),pD:12+5*S(s*4),cab:0,maos:1})],
 flexao:['Flexão',3,null,0,'Corpo','faz flexão',/flexao|flexoes/,(p,s)=>{const k=.5+.5*S(s*5);return{rot:lerp(74,82,k),bE:lerp(74,40,k),aE:lerp(0,84,k),bD:lerp(74,40,k),aD:lerp(0,84,k),pE:0,pD:3,cab:-30,maos:1}}],
 polichinelo:['Polichinelo',2.6,'feliz',0,'Corpo','faz polichinelo',/polichinelo/,(p,s)=>{const k=.5+.5*S(s*8);return{bE:-160*k-10,bD:160*k+10,aE:0,aD:0,pE:-28*k,pD:28*k,up:9*Math.abs(S(s*8))}}],
 agachamento:['Agachamento',3,null,0,'Corpo','faz agachamento',/agachamento/,(p,s)=>{const k=.5+.5*S(s*4-1.5);return{pE:78*k,cE:-104*k,pD:82*k,cD:-106*k,lean:26*k,bE:80*k,bD:84*k,aE:0,aD:0}}],
 alongar:['Alongar',2.6,null,0,'Corpo','se alonga',/\balong(a|am|ando)\b/,(p,s)=>({lean:24*S(s*2),bE:165,bD:175,aE:20,aD:-20,pE:-14,pD:14})],
 espreguicar:['Espreguiçar',2,'dormindo',0,'Corpo','se espreguiça',/espreguic|boceja/,p=>{const k=S(p*Math.PI);return{bE:-155*k,aE:-24*k,bD:155*k,aD:24*k,lean:-13*k,cab:-12*k,up:2*k}}],
 escalar:['Escalar',2.6,null,0,'Corpo','escala',/\bescala(m|ndo)?\b/,(p,s)=>{const k=S(s*6);return{up:95*Math.min(1,p*1.25),bE:140+34*k,aE:18,bD:140-34*k,aD:18,pE:46-30*k,cE:-70,pD:46+30*k,cD:-70,lean:6}}],
 escorregar:['Escorregar',1.1,'surpreso',1,'Corpo','escorrega',/\bescorreg(a|am|ando)\b/,p=>{const k=suave(Math.min(1,p*1.5));return{rot:-62*k,pE:66*k,cE:-10*k,pD:82*k,cD:-6*k,bE:-96*k,bD:112*k,up:16*S(Math.min(1,p*1.5)*Math.PI),cab:12*k}}],
 levantar:['Levantar',1,null,0,'Corpo','se levanta',/\blevant(a|am|ando)\b(?!.*(mao|braco))/,p=>({pE:80*(1-p),cE:-88*(1-p),pD:70*(1-p),cD:-90*(1-p),lean:32*(1-p),bE:20,bD:26*(1-p)})],
 frio:['Tremer de frio',2.2,'triste',0,'Corpo','treme de frio',/\bfrio\b/,(p,s)=>({lean:9+2*S(s*46),bE:52,aE:104,bD:48,aD:112,pE:-3,pD:3+2*S(s*46),cab:9+2*S(s*40)})],
 calor:['Sentir calor',2.2,'triste',0,'Corpo','sente calor',/\bcalor\b/,(p,s)=>({lean:9,bD:60,aD:104+22*S(s*15),bE:-10,cab:-9,pD:12})],
 espirrar:['Espirrar',1.3,'surpreso',0,'Corpo','espirra',/espirr/,p=>{const k=p<.55?-p/.55:1-(p-.55)/.45;return{lean:p<.55?16*k:46*k,cab:p<.55?18*k:22*k,bD:70,aD:100,bE:20}}],
 levargolpe:['Levar golpe',.9,'surpreso',0,'Corpo','leva um golpe',/lev(a|am) (um )?(golpe|soco|chute|pancada)/,p=>{const k=S(Math.min(1,p*1.2)*Math.PI);return{lean:-34*k,cab:-22*k,bE:62*k,bD:74*k,aE:20,aD:20,pE:24*k,pD:-12*k,up:9*k}}],
 // sentir e gesticular
 concordar:['Dizer que sim',1.4,'feliz',0,'Sentir','concorda',/\bconcord(a|am|ando)\b|diz que sim/,(p,s)=>({cab:12+12*S(s*11)})],
 negar:['Dizer que não',1.5,'bravo',0,'Sentir','nega',/\bneg(a|am|ando)\b|diz que nao|balanca a cabeca/,(p,s)=>({cab:11*S(s*14),bD:52,aD:92+16*S(s*14),lean:-3})],
 ombros:['Dar de ombros',1.5,null,0,'Sentir','dá de ombros',/de ombros|nao sabe/,p=>{const k=S(Math.min(1,p*1.2)*Math.PI);return{bE:-34*k,aE:-78*k,bD:36*k,aD:78*k,cab:12*k,up:2*k}}],
 bracoscruzados:['Cruzar os braços',2,'bravo',1,'Sentir','cruza os braços',/cruza(m)? os bracos/,()=>({bE:44,aE:84,bD:26,aD:92,lean:-4,pE:-10,pD:10})],
 cintura:['Mãos na cintura',2,'feliz',1,'Sentir','põe as mãos na cintura',/na cintura/,()=>({bE:-46,aE:74,bD:-40,aD:78,lean:-4,pE:-12,pD:12})],
 vergonha:['Ficar com vergonha',2,'triste',0,'Sentir','fica com vergonha',/vergonha|envergonh/,(p,s)=>({bE:74,aE:102,bD:78,aD:100,lean:14,cab:18+2*S(s*5)})],
 facepalm:['Mão na testa',1.8,'triste',0,'Sentir','põe a mão na testa',/mao na testa|facepalm/,(p,s)=>({bD:84,aD:104,cab:20+3*S(s*4),lean:8})],
 chamar:['Chamar com a mão',1.6,'feliz',0,'Sentir','chama com a mão',/chama(m)? com a mao/,(p,s)=>({bD:92,aD:40+38*S(s*9),lean:4})],
 pare:['Mandar parar',1.5,'bravo',0,'Sentir','manda parar',/manda(m)? parar|faz sinal de pare/,()=>({bD:88,aD:6,lean:-5,pE:-14,pD:14})],
 joia:['Joia',1.5,'feliz',0,'Sentir','faz joia',/\bjoia\b/,(p,s)=>({bD:66,aD:38+6*S(s*8),cab:-5,lean:-3})],
 continencia:['Continência',1.6,null,0,'Sentir','bate continência',/continencia/,()=>({bD:118,aD:112,lean:-4,cab:-3})],
 rezar:['Rezar',2.6,'dormindo',0,'Sentir','reza',/\brez(a|am|ando)\b|\bora(m|ndo)\b/,(p,s)=>({bE:48,aE:86,bD:48,aD:86,cab:17+2*S(s*2),lean:5})],
 beijo:['Mandar beijo',1.6,'feliz',0,'Sentir','manda um beijo',/\bbeij/,p=>{const k=suave(lim((p-.35)/.35,0,1));return{bD:lerp(82,96,k),aD:lerp(110,8,k),lean:lerp(0,7,k)}}],
 sussurrar:['Cochichar',1.8,null,0,'Sentir','cochicha',/cochich/,(p,s)=>({lean:15,cab:7+2*S(s*7),bD:86,aD:98})],
 silencio:['Pedir silêncio',1.6,null,0,'Sentir','pede silêncio',/pede(m)? silencio/,()=>({bD:80,aD:112,lean:6})],
 surtar:['Surtar',2.2,'surpreso',0,'Sentir','surta',/\bsurt(a|am|ando)\b|desesper/,(p,s)=>({bE:128+8*S(s*22),aE:96,bD:132+8*S(s*20),aD:92,lean:7*S(s*9),cab:12*S(s*17),pE:-14+16*S(s*18),pD:14-16*S(s*18),cE:-20,cD:-20,up:4*Math.abs(S(s*18))})],
 // dança
 sambar:['Sambar',3,'feliz',0,'Dançar','samba',/\bsamb(a|am|ando)\b/,(p,s)=>{const f=s*13;return{pE:16*S(f),cE:-30*Math.max(0,S(f)),pD:-16*S(f),cD:-30*Math.max(0,-S(f)),lean:7*S(f/2),bE:-58+22*S(f/2),aE:-34,bD:62+22*S(f/2),aD:46,up:3*Math.abs(S(f)),cab:6*S(f/2)}}],
 forro:['Dançar forró',3,'feliz',0,'Dançar','dança forró',/forro/,(p,s)=>{const f=s*5;return{pE:20*S(f),cE:-16,pD:-20*S(f),cD:-16,lean:6*S(f),bE:78,aE:18,bD:62,aD:58,cab:-6*S(f)}}],
 breakdance:['Breakdance',3,'feliz',0,'Dançar','dança break',/\bbreak/,(p,s)=>({rot:180+26*S(s*9),bE:166,bD:194,aE:8,aD:-8,pE:52*S(s*8),cE:-34,pD:-52*S(s*8),cD:-34,maos:1})],
 floss:['Floss',2.8,'feliz',0,'Dançar','dança floss',/\bfloss\b/,(p,s)=>{const k=Math.sign(S(s*9))*Math.min(1,Math.abs(S(s*9))*2);return{bE:38*k,aE:0,bD:44*k,aD:0,lean:-9*k,pE:-9,pD:9,cab:4*k}}],
 dancarrobo:['Dança do robô',3,null,0,'Dançar','dança como robô',/danca(m|ndo)? como (um )?robo/,(p,s)=>{const k=Math.floor(s*2.6),a=[[90,90,-20,-90],[-40,-90,90,0],[90,0,90,90],[20,90,130,-90]][k%4];return{bE:a[0],aE:a[1],bD:a[2],aD:a[3],cab:k%2?11:-11,lean:k%2?4:-4}}],
 discoteca:['Discoteca',2.8,'feliz',0,'Dançar','dança disco',/danca(m|ndo)? disco/,(p,s)=>{const k=S(s*6)>0;return{bD:k?152:-32,aD:k?0:24,bE:-44,aE:88,lean:k?-9:9,pE:-15,pD:15,cD:k?-18:0,cab:k?-9:9}}],
 baterCabeca:['Bater cabeça',2.6,'bravo',0,'Dançar','bate cabeça',/bate(m|ndo)? cabeca/,(p,s)=>({lean:22+22*S(s*13),cab:22*S(s*13),bE:44,aE:70,bD:-12,aD:92,pE:-16,pD:18})],
 // luta
 gancho:['Gancho',.9,'bravo',0,'Lutar','dá um gancho',/gancho|uppercut/,p=>{const k=suave(lim((p-.35)/.2,0,1));return{bD:lerp(-36,158,k),aD:lerp(84,20,k),lean:lerp(20,-9,k),pE:-20,pD:lerp(44,14,k),cD:lerp(-62,-6,k),up:18*S(lim((p-.45)/.5,0,1)*Math.PI),bE:42,aE:90}}],
 voadora:['Voadora',1.1,'bravo',0,'Lutar','dá uma voadora',/voadora/,p=>{const k=S(lim((p-.12)/.76,0,1)*Math.PI);return{up:52*k,lean:-34*k,pD:96*k,cD:-4,pE:44*k,cE:-104*k,bE:-62*k,bD:46*k,aD:40}}],
 giratorio:['Chute giratório',1.1,'bravo',0,'Lutar','dá um chute giratório',/chute giratorio/,p=>({pD:92*S(p*Math.PI),cD:0,lean:-18*S(p*Math.PI),bE:60,aE:50,bD:-50,aD:50,pE:-6})],
 rasteira:['Rasteira',1,'bravo',0,'Lutar','dá uma rasteira',/rasteira/,p=>{const k=S(p*Math.PI);return{pE:84*k,cE:-140*k,pD:92*k,cD:-6,lean:-24*k,bE:-72*k,bD:62*k}}],
 bloquear:['Bloquear',1.4,'bravo',1,'Lutar','bloqueia',/bloquei|se defende/,(p,s)=>({bE:74,aE:96,bD:70,aD:92,lean:6,pE:-22,cE:-14,pD:26,cD:-34})],
 guarda:['Posição de luta',2,'bravo',1,'Lutar','fica em guarda',/em guarda|posicao de luta/,(p,s)=>({bE:62,aE:86,bD:44,aD:104,lean:8,pE:-22,cE:-16,pD:24,cD:-30,up:2*Math.abs(S(s*7))})],
 carregar:['Carregar poder',2.4,'bravo',0,'Lutar','carrega o poder',/carrega(m|ndo)? (o )?(poder|energia)/,(p,s)=>({bE:-48,aE:88+4*S(s*40),bD:48,aD:88+4*S(s*36),pE:-24,cE:-22,pD:24,cD:-28,lean:3*S(s*38),cab:-12})],
 rajada:['Rajada de energia',2,'bravo',0,'Lutar','dispara uma rajada',/dispara(m)? (uma )?rajada/,p=>p<.45?{bE:-30,aE:66,bD:-44,aD:80,lean:-13,pE:-26,cE:-18,pD:28,cD:-40}:{bE:88,aE:0,bD:92,aD:0,lean:16,pE:-32,cE:-6,pD:34,cD:-36}],
 atirar:['Atirar laser',1,'bravo',0,'Lutar','atira',/\batir(a|am|ando)\b/,p=>({bD:91+16*S(lim((p-.3)/.3,0,1)*Math.PI),aD:0,bE:74,aE:16,lean:-3,pE:-16,pD:18})],
 // usar objetos
 pegar:['Pegar objeto',1.1,null,0,'Usar','pega uma espada',/\b(peg(a|am|ando)|segur(a|am|ando)|apanha(m)?)\b/,p=>{const k=S(p*Math.PI);return{lean:58*k,pE:36*k,cE:-66*k,pD:42*k,cD:-70*k,bD:lerp(20,10,k),aD:lerp(40,0,k)}}],
 guardar:['Guardar objeto',.9,null,0,'Usar','guarda o objeto',/\b(guard(a|am|ando)|solta(m)? o|larga(m)?)\b/,p=>({bD:-46*S(p*Math.PI),aD:84*S(p*Math.PI)})],
 arremessar:['Arremessar',1.3,'bravo',0,'Usar','arremessa uma bola',/\b(arremess(a|am|ando)|jog(a|am|ando) (o|a|um|uma)|lanc(a|am) (o|a) )/,p=>{const k=suave(lim((p-.28)/.16,0,1));return{bD:lerp(212,58,k),aD:lerp(40,0,k),lean:lerp(-16,20,k),pE:-24,pD:26,cD:-18,bE:lerp(66,-40,k)}}],
 beber:['Beber',2,'feliz',0,'Usar','bebe',/\bbeb(e|em|endo)\b/,(p,s)=>{const k=suave(S(p*Math.PI));return{bD:lerp(40,82,k),aD:lerp(70,112,k),cab:-15*k,lean:-5*k}}],
 ler:['Ler',3,null,0,'Usar','lê um livro',/\ble(em|ndo)?\b/,(p,s)=>({bD:44,aD:74,bE:42,aE:76,cab:16+2*S(s*1.6)})],
 escrever:['Escrever',2.4,null,0,'Usar','escreve',/\bescrev(e|em|endo)\b/,(p,s)=>({bD:52+3*S(s*15),aD:62+5*S(s*19),bE:46,aE:70,cab:18,lean:8})],
 varrer:['Varrer',2.8,null,0,'Usar','varre',/\bvarr(e|em|endo)\b/,(p,s)=>({bD:36+18*S(s*5),aD:26,bE:50+16*S(s*5),aE:36,lean:12+4*S(s*5)})],
 pintar:['Pintar',2.8,'feliz',0,'Usar','pinta',/\bpint(a|am|ando)\b/,(p,s)=>({bD:98+30*S(s*4),aD:14,lean:4,cab:-6+5*S(s*4)})],
 fotografar:['Tirar foto',1.6,'feliz',0,'Usar','tira uma foto',/\bfoto(grafa(m|ndo)?)?\b/,()=>({bD:76,aD:92,bE:74,aE:94,cab:6,lean:-3})],
 cozinhar:['Cozinhar',3,'feliz',0,'Usar','cozinha com a panela',/\bcozinh(a|am|ando)\b/,(p,s)=>({bD:52,aD:44+5*S(s*13),bE:68+7*S(s*8),aE:52,cab:13})],
 pescar:['Pescar',3.2,null,0,'Usar','pesca',/\bpesc(a|am|ando)\b/,(p,s)=>({bD:58+3*S(s*3),aD:28,bE:52,aE:34,lean:-4,cab:4})],
 regar:['Regar',2.8,'feliz',0,'Usar','rega as plantas',/\breg(a|am|ando)\b/,(p,s)=>({bD:62+3*S(s*3),aD:22,lean:12,cab:12})],
 martelar:['Martelar',2.4,null,0,'Usar','martela',/\bmartel(a|am|ando)\b/,(p,s)=>{const k=Math.max(0,S(s*11));return{bD:lerp(48,132,k),aD:lerp(12,52,k),lean:14-8*k,bE:42,aE:40,cab:12}}],
 cavar:['Cavar',2.8,null,0,'Usar','cava',/\bcav(a|am|ando)\b/,(p,s)=>{const k=.5+.5*S(s*5);return{lean:lerp(14,40,k),bD:lerp(66,30,k),aD:20,bE:lerp(72,42,k),aE:16,pE:-16,pD:24,cD:-34*k}}],
 jogarvideogame:['Jogar videogame',3,'feliz',0,'Usar','joga videogame',/videogame/,(p,s)=>({bD:42,aD:72+3*S(s*21),bE:44,aE:70+3*S(s*17),lean:9+4*S(s*3),cab:6+5*S(s*4)})],
 tocartambor:['Tocar tambor',2.8,'feliz',0,'Usar','toca tambor',/toca(m|ndo)? (o )?tambor/,(p,s)=>({bD:44+20*S(s*15),aD:52,bE:44-20*S(s*15),aE:52,cab:7*S(s*7.5)})],
 tocarflauta:['Tocar flauta',2.8,'dormindo',0,'Usar','toca flauta',/flauta/,(p,s)=>({bD:78,aD:78,bE:70,aE:92+4*S(s*12),lean:5*S(s*2.5),cab:-3})],
 cantar:['Cantar',3,'feliz',0,'Usar','canta',/\bcant(a|am|ando)\b/,(p,s)=>({bD:62,aD:106,bE:-60+34*S(s*2.4),aE:-20,lean:-5+5*S(s*2.4),cab:-7})],
 mostrarobj:['Mostrar objeto',1.8,'feliz',0,'Usar','mostra um troféu',/\bmostr(a|am|ando) (um|uma|o|a)\b/,(p,s)=>({bD:140,aD:14+4*S(s*5),lean:-6,cab:-10,bE:-36,aE:70})]};
const MOV2='saltitar marchar mancar cambalear engatinhar rastejar corridaninja andarrobo moonwalk patinar skate pedalar cavalgar estrelinha'.split(' ');
GRUPOS['Dançar']=['dancar'];GRUPOS.Lutar=['socar','chutar','golpear','magia','desviar'];GRUPOS.Usar=['tocar','telefonar','comer'];delete GRUPOS.Fazer;GRUPOS.Corpo=GRUPOS.Corpo.filter(x=>x!=='desviar');
for(const[k,v]of Object.entries(MAIS)){ACOES[k]=[v[0],v[1],v[2]];if(v[3])ACOES[k][3]=1;GRUPOS[v[4]].push(k);FRASE[k]=v[5];POSE[k]=v[7]}
for(const k of MOV2){MOVE[k]=1;JEITOS.push(k)}
const GIRA={mortal:1,estrelinha:1},ALVOS={abracar:1,socar:1,chutar:1,golpear:1,magia:1,gancho:1,voadora:1,giratorio:1,rasteira:1,arremessar:1,atirar:1,rajada:1,beijo:1,sussurrar:1,apontar:1},PERTO={abracar:13,socar:15,chutar:16,golpear:17,gancho:13,voadora:18,giratorio:16,rasteira:15,sussurrar:12};
const GOLPES={socar:.48,chutar:.48,golpear:.42,gancho:.5,voadora:.5,giratorio:.5,rasteira:.5,arremessar:.85,atirar:.45,rajada:.6,magia:.82};

// ===== OBJETOS DE MÃO =====
const ITENS2=['maçã','sorvete','pizza','hambúrguer','copo','garrafa','xícara','vassoura','pincel','câmera','panela','vara de pesca','regador','pá','lápis','machado','picareta','lança','arco','sabre de luz','blaster','tocha acesa','lupa','chave','controle','notebook','mala','sacola','buquê','flauta','bomba','poção','dinheiro','coração','pipa','leque','jornal','megafone','raquete','taco','chicote','tridente','foice','serpentina'];
OP.mao.push(...ITENS2);
const ITEMACAO={varrer:'vassoura',pintar:'pincel',fotografar:'câmera',cozinhar:'panela',pescar:'vara de pesca',regar:'regador',martelar:'martelo',cavar:'pá',ler:'livro',escrever:'lápis',jogarvideogame:'controle',tocarflauta:'flauta',cantar:'microfone',atirar:'blaster'};
const SEMITEM=['aplaudir','abracar','empurrar','bananeira','flexao','engatinhar','breakdance','estrelinha','rezar','polichinelo','rastejar','bracoscruzados','cintura','vergonha','surtar','rajada','carregar','tocartambor','pegar','guardar'];
const NAMAO=['chave','moeda']; // só para busca
const lp=t=>sa(t).replace(/[^a-z0-9]+/g,' ').trim();
function itemDe(t){if(/^\s*img:/.test(t))return String(t).trim();const a=' '+sa(t).replace(/[^a-z0-9 ]/g,' ')+' ',NK=Object.keys(PECAS).length+OP.mao.length;if(itemDe.n!==NK){itemDe.n=NK;itemDe.c=[...OP.mao.slice(1).map(k=>[k,lp(k)]),...Object.keys(PECAS).flatMap(k=>[[k,k],[k,lp(NP(k))]]),['espada','sabre'],['bola','bolinha'],['celular','telefone'],['bolo','torta'],['copo','suco'],['copo','agua'],['café','cafezinho'],['violao','guitarra'],['baloes','baloes']].sort((x,y)=>y[1].length-x[1].length).filter(k=>k[1].length>1).map(k=>[k[0],' '+k[1]+' '])}return itemDe.c.find(k=>a.includes(k[1]))?.[0]||null}
const rotItem=k=>OP.mao.includes(k)?cap(k):NP(k);
const itemBase=item;item=function(g,k,c,t){
 if(!ITENS2.includes(k)){if(!OP.mao.includes(k)&&k!=='violao'&&PECAS[k]){const b=caixa({objetos:{}},{tipo:k}),z=Math.min(46/(b[2]-b[0]),42/(b[3]-b[1]),1);g.save();g.translate(-(b[0]+b[2])/2*z,4+b[1]*z);g.scale(z,z);for(const o of PECAS[k][1])forma(g,o,PECAS[k][0],'');g.restore();return}return itemBase(g,k,c,t)}
 g.lineWidth=2.4;g.strokeStyle=TINTA;const pin=(cor,s=1)=>{g.fillStyle=degr(g,cor,-16,-30,16,10);g.fill();if(s)g.stroke()},F=(cor,...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();pin(cor)},B=(cor,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,PI2);pin(cor)},Q=(cor,x,y,l,a,r=1)=>{g.beginPath();g.roundRect(x,y,l,a,r);pin(cor)},M='#8a5a3a',A='#dfe6ec';
 switch(k){
 case'maçã':B('#e5533d',0,-9,8.5);g.beginPath();g.moveTo(0,-17);g.lineTo(2,-22);g.stroke();F('#4fae5f',[2,-20],[9,-24],[7,-18]);break;
 case'sorvete':F('#e0a860',[-6.5,-13],[6.5,-13],[0,6]);B('#f7b6cb',-3,-18,6);B('#bfe3f5',4,-19,6);B('#fff2dc',0,-25,6);break;
 case'pizza':F('#e8b45a',[-11,-22],[11,-22],[0,5]);F('#ffd96a',[-8,-19],[8,-19],[0,1]);B('#d92d3a',-2,-14,2.6);B('#d92d3a',3,-10,2);break;
 case'hambúrguer':Q('#e0a04a',-11,-19,22,8,5);Q('#4fae5f',-12,-12,24,3.4);Q('#6b4326',-11,-9,22,5);Q('#e0a04a',-11,-4,22,5,2);break;
 case'copo':F('#bfe3f5',[-6,-17],[6,-17],[4.6,2],[-4.6,2]);F('#ffb03a',[-5.4,-11],[5.4,-11],[4.6,2],[-4.6,2]);break;
 case'garrafa':Q('#3f9b57',-5,-19,10,23,3);Q('#3f9b57',-2,-29,4,11);Q('#f3e2b8',-5,-13,10,8);break;
 case'xícara':g.beginPath();g.arc(8,-7,4,-1.5,1.5);g.stroke();Q('#fff',-7,-14,14,15,3);g.globalAlpha=.6;g.beginPath();g.moveTo(-2,-18);g.quadraticCurveTo(-5+S(t*4)*2,-23,-1,-28);g.moveTo(3,-18);g.quadraticCurveTo(6+S(t*4)*2,-23,3,-28);g.stroke();g.globalAlpha=1;break;
 case'vassoura':Q(M,-2,-46,4,88);F('#e8b84a',[-5,38],[5,38],[13,58],[-13,58]);break;
 case'pincel':Q(M,-1.8,-20,3.6,26);Q('#cfd6de',-2.6,-24,5.2,5);F(c,[-3,-24],[3,-24],[1,-33]);break;
 case'câmera':Q('#2a3040',-12,-15,24,17,3);Q('#2a3040',-5,-19,10,5);B('#7fc4e8',4,-6.5,6);B('#d92d3a',-8,-11,1.6);break;
 case'panela':Q('#465066',2,-3,14,4);Q('#5f6d8c',14,-10,26,15,3);g.globalAlpha=.5;g.fillStyle='#fff';for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;g.beginPath();g.arc(22+i*5,-14-q*24,3+q*4,0,PI2);g.globalAlpha=.55*(1-q);g.fill()}g.globalAlpha=1;break;
 case'vara de pesca':Q(M,-2,-8,4,16);g.beginPath();g.moveTo(0,-6);g.quadraticCurveTo(2,-46,22,-68);g.stroke();g.lineWidth=1.2;g.beginPath();g.moveTo(22,-68);g.lineTo(58+S(t*2)*2,38);g.stroke();B('#e5533d',58+S(t*2)*2,38,3);break;
 case'regador':Q('#3fb8b0',4,-10,22,18,3);F('#3fb8b0',[25,-2],[38,-13],[41,-10],[26,5]);g.beginPath();g.arc(10,-10,8,Math.PI,0);g.stroke();g.strokeStyle='#5db8e8';g.lineWidth=2;for(let i=0;i<6;i++){const q=(t*1.8+i/6)%1;g.globalAlpha=1-q;g.beginPath();g.moveTo(41+q*9+i%3*3,-9+q*42);g.lineTo(42+q*9+i%3*3,-4+q*42);g.stroke()}g.globalAlpha=1;break;
 case'pá':Q(M,-2,-36,4,62);F('#9aa6b8',[-8,24],[8,24],[7,40],[0,47],[-7,40]);break;
 case'lápis':F('#ffd23f',[-2.4,2],[2.4,2],[2.4,-20],[-2.4,-20]);F('#f3d9a8',[-2.4,2],[2.4,2],[0,9]);Q('#e8768a',-2.4,-24,4.8,4);break;
 case'machado':Q(M,-2.2,-42,4.4,52);F(A,[2,-42],[17,-49],[19,-24],[2,-29]);break;
 case'picareta':Q(M,-2.2,-40,4.4,50);g.beginPath();g.moveTo(-21,-32);g.quadraticCurveTo(0,-54,21,-32);g.quadraticCurveTo(0,-44,-21,-32);pin('#9aa6b8');break;
 case'lança':Q(M,-1.8,-62,3.6,100);F(A,[-5,-62],[0,-80],[5,-62]);F('#d92d3a',[2,-60],[15,-54],[2,-48]);break;
 case'arco':g.lineWidth=5.4;g.beginPath();g.arc(-13,0,27,-1.15,1.15);g.stroke();g.strokeStyle='#a9774a';g.lineWidth=2.6;g.stroke();g.strokeStyle=TINTA;g.lineWidth=1.2;g.beginPath();g.moveTo(-2,-25);g.lineTo(-2,25);g.stroke();break;
 case'sabre de luz':{Q('#8b97a8',-2.6,-7,5.2,14);g.save();g.lineCap='round';for(const[w,a]of[[15,.2],[9,.45]]){g.strokeStyle=hexa(c,a);g.lineWidth=w+S(t*40)*.8;g.beginPath();g.moveTo(0,-9);g.lineTo(0,-60);g.stroke()}g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.restore();break}
 case'blaster':g.save();Q('#8b97a8',-6,-6,5,13,2);Q(c,-9,-11,26,9,3);Q('#ffd23f',16,-9.6,6,6,2);B('#5cf0e0',-2,-6.5,2.4);g.restore();break;
 case'tocha acesa':itemBase(g,'varinha',c,t);F(M,[-3,4],[3,4],[4,-22],[-4,-22]);F('#ff8a2a',[-7,-22],[-6,-34+S(t*17)*2],[0,-46+S(t*13)*3],[6,-34],[7,-22]);F('#ffe05a',[-3,-22],[0,-36+S(t*15)*2],[3,-22]);break;
 case'lupa':Q(M,-2.2,-8,4.4,16,2);g.lineWidth=5.6;g.beginPath();g.arc(0,-19,10,0,PI2);g.fillStyle='#d8eef8a0';g.fill();g.stroke();g.strokeStyle='#ffd23f';g.lineWidth=2.4;g.stroke();break;
 case'chave':g.lineWidth=6;g.beginPath();g.arc(0,-17,6,0,PI2);g.moveTo(0,-11);g.lineTo(0,10);g.moveTo(0,4);g.lineTo(6,4);g.moveTo(0,9);g.lineTo(6,9);g.stroke();g.strokeStyle='#ffd23f';g.lineWidth=2.6;g.stroke();break;
 case'controle':Q('#2a3040',-13,-9,26,13,6);B('#e5533d',6,-4,1.8);B('#3fbf6a',9,-1,1.8);g.fillStyle='#fff';g.fillRect(-9,-4,6,2);g.fillRect(-7,-6,2,6);break;
 case'notebook':F('#9aa6b8',[-15,0],[15,0],[18,5],[-18,5]);Q('#2a3040',-15,-20,30,20,2);g.fillStyle='#7fc4e8';g.fillRect(-12.6,-17.6,25.2,15);break;
 case'mala':g.beginPath();g.roundRect(-6,2,12,8,3);g.stroke();Q('#a8662f',-17,8,34,24,3);Q('#ffd23f',-3,17,6,5);break;
 case'sacola':g.beginPath();g.arc(0,8,6,Math.PI,0);g.stroke();F(c,[-11,8],[11,8],[13,32],[-13,32]);break;
 case'buquê':F('#f3e2b8',[-9,-14],[9,-14],[2,8],[-2,8]);[[-7,-19],[7,-19],[0,-26],[-3,-16],[5,-15]].forEach(([x,y],i)=>{B(['#e8476a','#ffd23f','#9a4fd0','#fff','#e8476a'][i],x,y,5)});break;
 case'flauta':Q('#cfd6de',-4,-2.4,42,4.8,2);for(let i=0;i<5;i++)B('#2a3040',6+i*6,0,1);break;
 case'bomba':B('#2a3040',0,-13,12);Q('#5f6d8c',-3,-28,6,5);g.beginPath();g.moveTo(0,-28);g.quadraticCurveTo(5,-37,11,-35);g.stroke();B(S(t*30)>0?'#ffe05a':'#ff8a2a',12,-35,3.6);break;
 case'poção':F('#8a5cf0',[-3,-15],[3,-15],[10,0],[7,5],[-7,5],[-10,0]);Q('#d8eef8',-3,-22,6,8);Q(M,-2.4,-26,4.8,5);B('#d0b8ff',-2,-2,1.6);break;
 case'dinheiro':for(let i=2;i>=0;i--)Q('#6fbf7a',-13+i*2,-13-i*3,26,13,1);B('#d8f0d0',0,-7,3.6);break;
 case'coração':{const z=1+.12*S(t*7);g.save();g.translate(0,-16);g.scale(z,z);g.beginPath();g.moveTo(0,12);g.bezierCurveTo(-23,-3,-12,-19,0,-8);g.bezierCurveTo(12,-19,23,-3,0,12);pin('#e8476a');g.restore();break}
 case'pipa':{const x=60+S(t*1.3)*8,y=-130+S(t*1.9)*7;g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(38,-26,x,y);g.stroke();g.lineWidth=2.4;F(c,[x,y-22],[x+15,y],[x,y+24],[x-15,y]);g.beginPath();g.moveTo(x,y+24);g.quadraticCurveTo(x-13+S(t*4)*5,y+42,x+4,y+60);g.stroke();break}
 case'leque':g.beginPath();g.moveTo(0,0);g.arc(0,0,24,-2.5,-.64);g.closePath();pin(c);for(let i=0;i<5;i++){const a=-2.35+i*.4;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*23,S(a)*23);g.stroke()}break;
 case'jornal':Q('#f4f2ea',-15,-24,30,28);g.fillStyle=TINTA;g.fillRect(-11,-20,22,3.4);g.fillStyle='#9aa3ad';for(let i=0;i<4;i++)g.fillRect(-11,-13+i*3.6,i%2?22:10,1.6);break;
 case'megafone':F('#fff',[-4,-6],[24,-17],[24,11],[-4,0]);F('#e5533d',[20,-15.4],[26,-18],[26,12],[20,9.4]);Q('#e5533d',-10,-7,7,8,2);break;
 case'raquete':Q(M,-2.2,-10,4.4,20,2);g.lineWidth=5.6;g.beginPath();g.ellipse(0,-26,11,15,0,0,PI2);g.stroke();g.strokeStyle=c;g.lineWidth=2.6;g.stroke();g.strokeStyle='#9aa3ad';g.lineWidth=.9;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(i*4,-38);g.lineTo(i*4,-14);g.moveTo(-9,-26+i*5);g.lineTo(9,-26+i*5);g.stroke()}break;
 case'taco':F('#d8a566',[-2,8],[2,8],[5,-42],[0,-47],[-5,-42]);break;
 case'chicote':Q(M,-2.2,-12,4.4,16,2);g.lineWidth=2.6;g.beginPath();g.moveTo(0,-12);for(let i=1;i<12;i++)g.lineTo(i*6,-12-S(t*6+i*.7)*i*1.6);g.stroke();break;
 case'tridente':Q('#ffd23f',-1.8,-52,3.6,90);g.lineWidth=6;g.beginPath();g.moveTo(-11,-70);g.lineTo(-11,-54);g.lineTo(11,-54);g.lineTo(11,-70);g.moveTo(0,-54);g.lineTo(0,-76);g.stroke();g.strokeStyle='#ffd23f';g.lineWidth=2.6;g.stroke();break;
 case'foice':Q(M,-2,-56,4,94);g.beginPath();g.moveTo(0,-56);g.quadraticCurveTo(33,-62,42,-30);g.quadraticCurveTo(24,-48,0,-46);g.closePath();pin(A);break;
 case'serpentina':for(let j=0;j<3;j++){g.strokeStyle=['#e8476a','#ffd23f','#3fbf6a'][j];g.lineWidth=3;g.beginPath();for(let i=0;i<14;i++)g.lineTo(i*4,-6-j*8-i*1.5+S(t*7+i*.8+j)*5);g.stroke()}break}};
// item que está na mão em um instante
function itemEm(c,p,t){let k=p.mao||'nenhum';for(const e of c.eventos.filter(e=>e.quem===p.nome&&e.t<=t).sort((a,b)=>a.t-b.t)){const f=(t-e.t)/e.dur;if(e.acao==='pegar'&&f>.5)k=e.item||'espada';else if(e.acao==='pegarpeca'){if(f>.66){const i=idxPeca(c,e);if(i>=0)k=c.cenario.pecas[i].tipo}}else if(e.acao==='guardar'&&f>.5)k='nenhum';else if(e.acao==='arremessar'){if(f<.42)k=e.item||(k==='nenhum'?'bola':k);else if(!e.item||f<1)k='nenhum'}else if(t<fimEv(e)&&(e.item||e.acao==='mostrarobj'&&k==='nenhum'))return e.item||'trofeu'}return k}
const lancado=(c,p,e)=>e.item||(q=>q==='nenhum'?'bola':q)(itemEm(c,p,Math.max(0,e.t-.01)));
