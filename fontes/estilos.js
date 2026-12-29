// ===== ESTILO E DURAÇÃO escolhidos antes de criar =====
const ESTILOS={blocos:{r:'Blocos',d:'bonecos quadrados em 3D',corpo:'blocos',d3:true},massinha:{r:'Massinha',d:'redondos em 3D',corpo:'cartum',d3:true},fofinho:{r:'Fofinho',d:'cabeça grande em 3D',corpo:'fofinho',d3:true},quadrinhos:{r:'Quadrinhos',d:'3D com contorno preto',corpo:'cartum',d3:true,arte:'toon'},pixel:{r:'Pixel',d:'jogo antigo',corpo:'blocos',d3:true,arte:'pixel'},desenho:{r:'Desenho 2D',d:'traço com contorno',corpo:'cartum',d3:false},palito:{r:'Palito',d:'boneco palito em 2D',corpo:'palito',d3:false}};
let PREF={estilo:null,min:1,fmt:'narrado'};try{PREF={...PREF,...JSON.parse(localStorage.getItem('palito-pref')||'{}')};if(PREF.estilo&&!ESTILOS[PREF.estilo])PREF.estilo=null}catch{}
const salvaPref=()=>{try{localStorage.setItem('palito-pref',JSON.stringify(PREF))}catch{}pintaPref()};
function vesteEst(p,id){const E=ESTILOS[id];if(!E||p.est===id)return;p.corpo0=p.corpo0||p.corpo||'cartum';p.est=id;if(p.bicho)return;if(p.corpo0==='parrudo'&&id!=='palito')p.corpo='parrudo';else if(p.especie==='esqueleto')p.corpo='palito';else p.corpo=E.corpo}
function poeEstilo(p,id,com3=true){const E=ESTILOS[id];if(!E)return p;p.estilo=id;p.arte=E.arte||'';if(com3)p.d3=E.d3&&inicia3();p.personagens.forEach(q=>vesteEst(q,id));return p}
function estiloDe(t){return/\b(blocos?|roblox|minecraft|quadrad\w+|cubos?)\b/.test(t)?'blocos':/\b(massinha|pixar|argila)\b/.test(t)?'massinha':/\b(fofinh\w+|chibi|cabec(a|udos?) grande)\b/.test(t)?'fofinho':/\b(quadrinhos?|gibi|hq|cel shading)\b/.test(t)?'quadrinhos':/\b(pixel|8 ?bits?|retro)\b/.test(t)?'pixel':/\b(palitos?|stickman)\b/.test(t)?'palito':/\b(desenho 2d|cartoon|cartum)\b/.test(t)?'desenho':null}
const nomeMin=m=>m<1?Math.round(m*60)+' s':(m+' min').replace('.',',');
function pintaPref(){{const f=$('#bfmt'),i=$('#bia');if(f)f.value=PREF.fmt;{const r=$('#brisca');if(r)r.value=PREF.risca===0?'0':'1'}if(i&&typeof IA!=='undefined'){i.textContent=iaOk()?'✨ IA: ligada':'✨ Colar chave da IA grátis';i.classList.toggle('lig',!!iaOk());i.classList.toggle('cha',!iaOk());i.hidden=!iaOk()&&!PREF.iaMin;caixaIA()}}const a=$('#best'),b=$('#bdur');if(!a)return;a.textContent='Estilo: '+(PREF.estilo?ESTILOS[PREF.estilo].r:'automático');const l=[1,2,3,5,8,10];if(!l.includes(PREF.min))l.push(PREF.min);b.replaceChildren(...l.sort((x,y)=>x-y).map(m=>h('option',{value:m,selected:m===PREF.min},'Duração: '+'cerca de '+nomeMin(m))))}
function escolheEst(id){PREF.estilo=id;salvaPref();const tem=MSGS.some(m=>m.v);if(id&&(tem||modo!=='chat')){faz(()=>{const o=P.d3;poeEstilo(P,id);if(ESTILOS[id].d3&&!P.d3)aviso('Este navegador não abriu o 3D, então usei a versão 2D do estilo.',6000)});marca3();aviso(`Estilo ${ESTILOS[id].r} neste vídeo e nos próximos.`)}}
function dlgEstilo(){parar();const cs=[],car=(id,E)=>{const c=h('canvas',{width:300,height:200,css:'width:100%;border-radius:8px;display:block'});cs.push([id,c]);return h('button',{class:'est','aria-pressed':PREF.estilo===id,onclick:()=>{dlg.close();escolheEst(id)}},c,h('b',{},E.r),h('span',{class:'m'},E.d))};dlg.classList.add('gde');dlg.addEventListener('close',()=>dlg.classList.remove('gde'),{once:true});
 abre(h('h2',{},'Estilo do vídeo'),h('p',{class:'m'},'Vale para o vídeo aberto e para os próximos. Você pode trocar quando quiser.'),h('div',{class:'ests'},Object.entries(ESTILOS).map(([k,E])=>car(k,E))),h('div',{class:'r rw',css:'justify-content:space-between;margin-top:14px'},h('button',{onclick:()=>{PREF.estilo=null;salvaPref();dlg.close()}},'Deixar automático'),h('button',{onclick:()=>dlg.close()},'Fechar')));
 cs.forEach(([id,c],i)=>setTimeout(()=>{if(!c.isConnected)return;const p=poeEstilo({formato:'16:9',visual:'cinema',objetos:{},baloes:false,legendas:false,personagens:[{nome:'A',...comModelo('Menino')},{nome:'B',...comModelo('Mulher')}],cenas:[{id:'prev'+id,pos:{A:37,B:63},cenario:{...clona(PRESETS.praca)},camera:'fixa',filtro:'nenhum',eventos:[{id:'1',quem:'A',acao:'acenar',t:0,dur:2},{id:'2',quem:'B',acao:'comemorar',t:0,dur:2},{id:'3',quem:'cena',acao:'camera',plano:'close',x:50,t:0,dur:3,corte:true}]}]},id);const g=c.getContext('2d');g.scale(200/720,200/720);g.translate(-100,0);desenhar(g,p,p.cenas[0],.8,{},null)},30+i*40))}
// ---- capítulos do meio: esticam a história sem fechar o enredo (1 consequências, 2 investigação, 3 crise) ----
const CAPS=[
[1,`Na escola, a professora falou sobre mim. | @escola; Professora apontar ~professora; H vergonha ~mim
Levanta a mão quem é normal, ela pediu. | Professora chamar; Guto acenar ~mão; Bia acenar ~mão
Todo mundo levantou. | Guto comemorar; Bia comemorar; Tião comemorar; !aberto
Eu levantei também. | H acenar ~levantei; !medio H
A professora riu tão alto que o vidro quebrou. | Professora rir ~riu; #vidro ~quebrou
Fui parar na última cadeira da sala. | H sentar; +cadeira
Do lado da planta. | H sentar; +vaso
E a planta também tinha a regra. | +vaso; H facepalm ~regra; #tadum ~regra`],
[1,`Virei notícia. | @cidade; Repórter fotografar; H acenar; *flash ~notícia
A manchete dizia: o menino diferente. | H ler; !close H
Vieram três canais de televisão. | Repórter acenar; Câmera fotografar; H assustar ~três; !aberto
Perguntaram como eu dormia. | H ombros; Repórter chamar
Perguntaram o que eu comia. | H comer ~comia; Repórter escrever
Eu falei: pão com ovo. | H joia ~pão; !close H
No dia seguinte, acabou todo o pão da cidade. | @comercio; M correr ~acabou; !aberto
E a fila do ovo deu a volta no quarteirão. | M parado; Galinha negar; !aberto`],
[1,`A minha avó tentou me ensinar. | @sala; Vó apontar; H sentar
É só relaxar, ela falou. | Vó levitar ~relaxar; *magico Vó ~relaxar
Eu relaxei. | H levitar; !medio H
Nada. | H ombros; #grilosilencio; !close H
Ela trouxe um chá. | Vó mostrarobj xícara ~chá; H beber
Nada. | H negar; !close H
Ela trouxe um chinelo. | Vó golpear ~chinelo; H sair ~chinelo
Aí eu relaxei correndo. | H correr; Vó correr; !aberto; #whoosh`],
[1,`Abriram uma loja só para quem segue a regra. | @comercio; Vendedor chamar ~loja; M andar; !aberto
Na porta tinha uma placa com a minha foto. | +placa; H assustar ~foto
E em cima, escrito: ele não. | +placa; H cintura; !medio H
Eu voltei de bigode falso. | H furtivo ~voltei; #misterio
O vendedor olhou para mim por um minuto. | Vendedor parado; !close Vendedor
E perguntou se o bigode estava à venda. | Vendedor apontar ~bigode; H ombros ~venda
Vendi por vinte reais. | H comemorar ~vendi; *dinheiro ~vinte
Foi o melhor negócio da minha vida. | H joia; !close H`],
[1,`O prefeito marcou uma festa na praça. | @praça noite; +bolo; M dancar; *confete ~festa; !aberto
Era a festa da regra. | Prefeito acenar; *fogos ~regra; !medio Prefeito
Todo mundo dançou a mesma dança. | M sambar ~dançou; *notas; !aberto
Menos eu. | H bracoscruzados; !close H
Eu dancei a minha. | H breakdance ~dancei; !medio H
A música parou. | M parado ~parou; #erro ~parou; !aberto
Uma criança pequena bateu palma. | Criança aplaudir ~palma; !medio Criança
A mãe dela tampou a mão. | Mãe silencio; Criança vergonha; #silencio constrangedor`],
[1,`O Guto resolveu me copiar. | @praça; Guto apontar H ~copiar
Ele andava igual a mim. | H andar; Guto andar; !aberto
Falava igual a mim. | H chamar; Guto chamar
Até tropeçou igual a mim. | H cair ~tropeçou; Guto cair ~igual; !aberto
Em uma semana, eram dez iguais a mim. | M acenar ~dez; !aberto
E eu fiquei com cara de cópia. | H facepalm ~cópia; !close H`],
[2,`Uma noite, eu ouvi um barulho embaixo da fonte. | @praça noite; H procurar ~ouvi; +fonte; #misterio ~barulho
Eu encostei o ouvido no chão. | H agachar ~encostei; !close H
Alguém estava batendo de volta. | H assustar ~batendo; #toctoc ~batendo; *exclamacao H ~volta
Três batidas. | H parado; #toctoc
Eu respondi com duas. | H pisotear ~duas; #toctoc ~duas
A fonte abriu no meio. | +fonte; *tremor ~abriu; H cambalear
Lá embaixo tinha uma escada. | +escada; H apontar ~escada
E uma luz acesa. | *luzdivina H ~luz; H assustar; !medio H`],
[2,`No fim da escada, tinha uma porta com o meu nome. | @masmorra; H furtivo; +porta
Eu nunca estive ali. | H negar ~nunca; !close H
Girei a maçaneta. | H empurrar ~girei; +porta; #porta ~maçaneta
Do outro lado, milhares de livros. | +estante; H assustar ~livros
Um para cada morador. | H pegar livro ~cada; +estante
Abri o do prefeito. | H ler ~abri; !medio H
Estava em branco. | H assustar ~branco; !close H; #erro ~branco
Abri o meu. | H ler; +estante
A última página era de amanhã. | H assustar ~amanhã; *trevas ~amanhã; #tadum ~amanhã`],
[2,`Minha avó guardava uma caixa embaixo da cama. | @quarto; Vó apontar; +cama
Ela disse que eu nunca podia abrir. | Vó negar ~nunca; H concordar
Eu esperei ela dormir. | Vó dormir ~dormir; H silencio
Dentro tinha uma foto velha da cidade. | +caixa; H pegar ~foto; !medio H
Na foto, não existia regra nenhuma. | M dancar; @praça tarde; !aberto
Todo mundo sorria. | M rir ~sorria; !aberto
E, no canto da foto, tinha um menino. | Menino acenar; !medio Menino
Com o meu boné. | Menino parado; H assustar ~boné; *exclamacao H ~boné`],
[2,`Eu resolvi sair da cidade. | @cidade; H andar; +placa
Andei por uma hora inteira. | @deserto; H andar; !medio H
Passei pela última casa. | H andar ~passei; @campo
Passei pela ponte. | +ponte; H correr
E cheguei na primeira casa de novo. | @cidade; H assustar ~primeira; *interrogacao H ~novo
Tentei pelo outro lado. | H correr ~tentei; !medio H
Mesma casa. | H facepalm; !close H
Um velho riu na varanda. | Seu Zé rir ~riu; !medio Seu Zé
Você também tentou?, ele falou. | Seu Zé chamar ~também; H assustar ~tentou; #tadum`],
[2,`O cachorro da rua começou a me seguir. | @cidade; Cachorro andar ~seguir; H andar
Ele parava onde eu parava. | H parado; Cachorro sentar ~parava
Ele latiu para um muro vazio. | Cachorro rugir ~latiu; #latido ~latiu
Eu olhei bem para o muro. | H procurar; !close H
O muro piscou. | H assustar ~piscou; *flash ~piscou; *exclamacao H ~piscou
O cachorro cavou um buraco. | Cachorro pisotear ~cavou; *poeira Cachorro ~cavou
E tirou de lá uma chave dourada. | Cachorro comemorar ~chave; *luzdivina Cachorro ~dourada
Com o número da minha casa. | H assustar ~número; ^H 27; !medio H
^-`],
[2,`Eu segui o prefeito numa segunda-feira. | @cidade tarde; Prefeito andar; H furtivo ~segui
Ele entrou no beco sem saída. | Prefeito sair ~entrou; H agachar
E não saiu mais. | H procurar ~saiu; #grilosilencio
Só tinha uma lixeira. | +lixeira; H ombros; !medio H
Eu abri a tampa. | +lixeira; H empurrar ~abri; #porta ~tampa
Tinha um elevador. | *luzdivina H ~elevador; H assustar ~elevador
Com um botão só. | H apontar ~botão; !close H
E eu apertei, claro. | H empurrar ~apertei; #ding ~apertei; *tremor ~claro`],
[2,`Choveu por três dias sem parar. | @cidade chuva; M correr; #trovao ~choveu; !aberto
No primeiro dia, ninguém ligou. | M ombros ~ninguém; !aberto
No segundo, a regra começou a falhar. | Tião assustar ~falhar; *curtocircuito Tião ~falhar
O Seu Zé esqueceu a regra por um minuto. | Seu Zé dancar ~esqueceu; !medio Seu Zé
E, por um minuto, ele foi feliz. | Seu Zé comemorar ~feliz; *coracoes Seu Zé ~feliz
Eu anotei tudo. | H escrever ~anotei; !close H
No terceiro dia, o sol voltou. | @cidade; M acenar; !aberto
E o Seu Zé não lembrava de nada. | Seu Zé ombros ~nada; H facepalm`],
[3,`O prefeito fez uma reunião urgente. | @praça; Prefeito chamar ~reunião; M parado; #sirene ~urgente; !aberto
O assunto era eu. | Prefeito apontar H ~eu; H assustar ~eu
Quem acha que ele deve ir embora?, ele perguntou. | Prefeito chamar; !medio Prefeito
Um por um, todos levantaram a mão. | M acenar ~levantaram; !aberto
Até o meu cachorro. | Cachorro sentar; !medio Cachorro
Só a minha avó ficou de braço cruzado. | Vó bracoscruzados ~braço; !medio Vó
Ela olhou para mim e piscou. | Vó joia ~piscou; !close Vó
Eu tinha até meia-noite. | H assustar ~meia-noite; #relogio ~meia; !close H`],
[3,`Naquela noite, a luz da cidade acabou. | @cidade noite; *trevas ~acabou; M assustar ~acabou; #erro ~acabou; !aberto
Só a minha janela continuou acesa. | @quarto noite; H assustar; +abajur
Eles vieram na minha direção. | @cidade noite; M zumbi ~vieram; !aberto
Andando todos no mesmo passo. | M marchar ~passo; !aberto
Eu fechei a porta. | @sala noite; H empurrar ~fechei; +porta; #porta ~fechei
Eles bateram três vezes. | H assustar ~bateram; #toctoc ~três; !close H
Depois ficou um silêncio. | H silencio; #grilosilencio
E alguém falou o meu nome, de dentro de casa. | H assustar ~dentro; *exclamacao H ~dentro; #tadum ~casa`],
[3,`Os guardas me procuraram na cidade inteira. | @cidade; Guarda procurar ~procuraram; !medio Guarda
Eu me escondi na padaria. | @comercio; H agachar ~escondi; #misterio
Dentro de um bolo. | +bolo; H agachar; !medio H
O guarda pediu uma fatia. | Guarda apontar ~fatia; +bolo
Eu segurei a respiração. | H assustar; !detalhe H; #coracao
O padeiro cortou bem do meu lado. | Padeiro golpear ~cortou; +bolo
Faltou um dedo. | Padeiro assustar ~dedo; H assustar ~faltou; *exclamacao H ~dedo
Aí o bolo espirrou. | *explosao ~espirrou; H espirrar ~espirrou; Guarda cair ~espirrou; !aberto`],
[3,`Eu subi no prédio mais alto. | @cidade tarde; H escalar ~subi; !medio H
Lá de cima, dava para ver o desenho das ruas. | H procurar ~ver; !medio H
As ruas formavam uma palavra. | H apontar ~palavra; *ideia H ~palavra
Levei um minuto para ler. | H pensar ~ler; !close H
Estava escrito: não acorde. | *trevas; H assustar ~acorde; #tadum ~acorde; !detalhe H
Nessa hora, a cidade respirou. | *tremor ~respirou; M cambalear ~respirou; !aberto
O chão subiu. | *tremor; H cambalear ~subiu
E desceu de volta, bem devagar. | *poeira ~desceu; H assustar; !medio H`],
[3,`O Guto me encontrou primeiro. | @floresta noite; Guto correr; H assustar ~encontrou
Ele estava sem fôlego. | Guto frio; !medio Guto
A regra parou de funcionar em mim, ele falou. | Guto surtar ~parou; !close Guto
E em mais quem?, eu perguntei. | H chamar ~quem; Guto ombros
Ele apontou para trás. | Guto apontar ~apontou; H procurar
Metade da cidade estava ali. | M acenar ~metade; !aberto
Todo mundo com medo. | M assustar ~medo; !aberto
E todo mundo olhando para mim. | M apontar ~olhando; H assustar ~mim; !aberto`],
[3,`Eu treinei a noite inteira. | @campo noite; H flexao ~treinei
Corri até cansar. | H correr ~corri; !medio H
Lutei com um espantalho. | H socar ~lutei; +espantalho; #whoosh ~lutei
O espantalho ganhou. | H cair ~ganhou; +espantalho; #tadum ~ganhou
Minha avó mandou eu parar de lutar. | Vó negar ~parar; H levantar
Força não resolve regra, ela falou. | Vó apontar ~força; !medio Vó
O que resolve é a pergunta certa. | Vó joia ~pergunta; *ideia H ~pergunta; H pensar ~pergunta
E eu já sabia qual era. | H concordar ~sabia; *aura H ~sabia; !close H`]];
// histórias curtas de moradores, para vídeos bem longos
const QUEMM=[['O padeiro','Padeiro','ele'],['A professora','Professora','ela'],['O carteiro','Carteiro','ele'],['A Dona Rosa','Dona Rosa','ela'],['O bombeiro','Bombeiro','ele'],['O Tião','Tião','ele'],['A Bia','Bia','ela'],['O Seu Zé','Seu Zé','ele'],['O motorista do ônibus','Motorista','ele'],['A vizinha','Vizinha','ela']];
const TENTM=[['tentou enganar a regra de disfarce','furtivo','disfarce','Usou um bigode de vassoura.','joia'],['tentou fugir pelo telhado','escalar','telhado','Subiu com um lençol nas costas.','pular'],['tentou comprar a regra','mostrarobj dinheiro','comprar','Ofereceu tudo que tinha no bolso.','apontar'],['tentou fazer a regra dormir','cantar','dormir','Cantou uma música de ninar.','dormir'],['escreveu uma carta para a regra','escrever','carta','Eram doze páginas, frente e verso.','ler'],['desafiou a regra para uma dança','dancar','dança','Treinou por uma semana.','sambar']];
const RESM=[['A regra respondeu com um raio.','raio','raio','assustar'],['Saiu fumaça pela orelha.','fumaca','fumaça','surtar'],['O chão tremeu e abriu um buraco.','rachadura','buraco','cair'],['Tudo congelou em volta.','gelo','congelou','frio'],['Veio um vento e levou o chapéu.','tornado','vento','cambalear'],['Apareceu um portal e devolveu a carta.','portalmagico','portal','assustar']];
const FIMM=['Hoje {e} conta essa história chorando de rir.','Hoje {e} só anda pela sombra.','Hoje {e} finge que nada aconteceu.','Hoje {e} dá aula sobre o assunto.','Hoje {e} tem uma placa na praça.','Hoje {e} mora com a minha avó.'];
function moradorCap(us){let k,q,t,r;do{q=sorte(QUEMM);t=sorte(TENTM);r=sorte(RESM);k=q[1]+t[2]}while(us.has(k)&&us.size<55);us.add(k);const f=sorte(FIMM).replace('{e}',q[2]);return`${q[0]} ${t[0]}. | @${sorte(['praça','cidade','comercio','parquinho'])}; ${q[1]} ${t[1]} ~${t[2]}\n${t[3]} | ${q[1]} ${t[4]}; !medio ${q[1]}\n${r[0]} | ${q[1]} ${r[3]} ~${r[2]}; *${r[1]} ${q[1]} ~${r[2]}\nA praça inteira viu. | M rir; !aberto\n${cap2(f)} | ${q[1]} ${sorte(['ombros','joia','cintura','facepalm'])}; !close ${q[1]}`}
const LIGA=['E isso foi só o começo. | H pensar; !close H','Mas a história não parou aí. | H negar ~não; !medio H','Aí as coisas ficaram estranhas. | H assustar ~estranhas; *interrogacao H ~estranhas','Só que eu ainda não sabia de tudo. | H pensar ~sabia; !close H','Uma semana depois, piorou. | @praça; H cambalear ~piorou; #tadum ~piorou'];
const segN=tx=>frasesN(tx).reduce((s,[f])=>s+Math.max(.7,.18+f.length/(RCPS[P?.ritmoNarr]||19.5))+.12,1.3);
// encaixa capítulos antes do clímax até chegar à duração pedida
function estica(tx,min){const[a,b]=tx.split(/\n###\n?/);if(b===undefined)return tx;const alvo=min*60;let t=segN(a+'\n'+b);if(min<=1||t>=alvo-9)return a+'\n'+b;const usad=new Set,esc=[],pool=embar(CAPS.map((c,i)=>i)).filter(i=>i!==7);const poe=i=>{esc.push([CAPS[i][0],CAPS[i][1]]);t+=segN(CAPS[i][1])-1.3;if(i===6){esc.push([2,CAPS[7][1]]);t+=segN(CAPS[7][1])-1.3}};const fase=[[],[],[]];pool.forEach(i=>fase[CAPS[i][0]-1].push(i));let v=0;while(t<alvo-9&&(fase[0].length||fase[1].length||fase[2].length)){const f=fase[v++%3];if(f.length)poe(f.pop())}
 while(t<alvo-6){const c=moradorCap(usad);esc.push([usad.size%2?1:2,c]);t+=segN(c)-1.3}
 esc.sort((x,y)=>x[0]-y[0]);const lg=embar(LIGA);return a+'\n'+esc.map(([,c],i)=>(i%3===0&&lg.length?lg.pop()+'\n':'')+c).join('\n')+'\n'+b}
