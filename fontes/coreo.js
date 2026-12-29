// ===== CENAS DE AÇÃO PRONTAS: coreografia, câmera, efeitos e obstáculos de uma vez =====
Object.assign(PROF,{barreira:16,cavalete:22,muro:26,conetransito:30,pilhadecaixas:44,lasersolo:12,alambrado:8});LUMI.add('lasersolo');
const TACAO={perseguicao:['Perseguição','Um foge e o outro corre atrás, saltando e derrubando obstáculos.',2],percurso:['Percurso de obstáculos','Parkour com saltos, deslizes e mortais.',1],luta:['Luta corpo a corpo','Troca de golpes com defesa, esquiva e golpe final.',2],poderes:['Duelo de poderes','Os dois carregam energia e disparam.',2],fuga:['Fuga com explosões','Corre com tudo explodindo atrás e termina no pouso de herói.',1]};
const mistL=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
const fechaCam=ev=>{const cs=ev.filter(e=>e.acao==='camera').sort((a,b)=>a.t-b.t),f=Math.max(...ev.filter(e=>e.acao!=='camera').map(e=>e.t+e.dur));cs.forEach((e,i)=>e.dur=Math.max(.2,(cs[i+1]?.t??f)-e.t));return ev};
function cenaAcao(tipo,A,B,o={}){const ev=[],pecas=[],base=clona(o.cenario||PRESETS.cidade),larga=['perseguicao','percurso','fuga'].includes(tipo),cen={corParede:'#f3dfc3',...base};
 const fx=(tp,t,x={})=>ev.push({id:uid(),quem:'cena',acao:'efeito',tipo:tp,t:Math.max(0,t),dur:EFEITOS[tp][1],...x}),cam=(plano,t,alvo,x={})=>ev.push({id:uid(),quem:'cena',acao:'camera',plano,t:Math.max(0,t),dur:.1,corte:true,...(alvo?{alvo}:{x:50}),...x}),som=(tp,t,vol=.8)=>ev.push({id:uid(),quem:'cena',acao:'som',tipo:tp,t,dur:SONS[tp][1],vol}),
 fio=(q,x,t)=>({q,x,t,vai(a,dx,dur,m={}){ev.push({id:uid(),quem:q,acao:a,t:this.t,dur,para:this.x+dx,...m});this.t+=dur;this.x+=dx;return this},faz(a,dur,m={}){ev.push({id:uid(),quem:q,acao:a,t:this.t,dur:dur||ACOES[a][1],...m});this.t+=dur||ACOES[a][1];return this}}),pos={};
 const alt=t=>{const b=caixa({objetos:{}},{tipo:t});return Math.abs(b[3]-b[1])},OB=mistL([['pilhadecaixas',62],['muro',52],['cavalete',44],['barril',46],['conetransito',40],['tronco',40],['cerca',46],['pneus',48],['lasersolo',30],['caixa',46]]),SB=mistL(['saltarobstaculo','passarporcima','mortalfrente','parafuso','saltolongo','saltarobstaculo','duplomortal']),BX=mistL(['deslizar','rolar','mergulho']);
 const poe=(k,x,h,m={})=>{const p={tipo:k,x,y:0,escala:lim(h/alt(k),.4,2.4),...m};pecas.push(p);return p};
 if(larga){// fundo repetido ao longo do caminho, sem atrapalhar a pista
  const f=cen.pecas.filter(p=>FUNDOP.has(p.tipo)&&!p.frente);cen.pecas=[0,1,2].flatMap(k=>f.map(p=>({...p,x:p.x*.95+k*76+(k%2?9:0)}))).filter(p=>p.x<232);
  const N=o.curta?3:tipo==='percurso'?5:4,a=fio(A,tipo==='perseguicao'?28:16,.1),marcos=[];const hB=Math.max(0,meiaLarg(P?.personagens.find(p=>p.nome===B),P?.formato==='16:9')-9),passo1=(168-(tipo==='percurso'?0:8))/N;
  a.vai('arrancada',10,.45,{emocao:tipo==='percurso'?'determinado':'medo'});
  for(let i=0;i<N;i++){const alta=i%3===1,k=alta?['barreira',100]:OB[i],ac=alta?BX[i%BX.length]:SB[i%SB.length],d=passo1*.52,c=passo1-d-(i?0:10);a.vai(i%2&&tipo!=='percurso'?'ziguezague':'correr',Math.max(6,c),Math.max(.32,c/40));const t0=a.t,dur=ACOES[ac][1]*.92;marcos.push({x:a.x+d/2,t:t0+dur*.5,p:poe(k[0],a.x+d/2,k[1]),alta,ac});a.vai(ac,d,dur);if(tipo!=='perseguicao'&&/mortal|parafuso/.test(ac))fx('impacto',t0+.1)}
  pos[A]=tipo==='perseguicao'?28:16;fx('riscos',.1);fx('riscos',marcos[1].t+.5);
  if(tipo==='perseguicao'){pos[B]=4-hB;const b=fio(B,4-hB,.45);b.faz('provocar',.7,{emocao:'furioso'});let ant=b.x;marcos.forEach((m,i)=>{const ult=i===N-1,te=m.t+.62,d1=m.x-13-hB-b.x;b.vai('correr',d1,Math.max(.3,te-b.t),{emocao:'furioso'});if(ult){b.faz('escorregar',.8,{emocao:'chocado'});fx('poeira',b.t-.5,{alvo:B,tam:1.6});fx('estrelas',b.t-.1,{alvo:B});b.faz('ofegante',1.7,{emocao:'tonto'})}else if(!m.alta&&i%2===0){b.vai('investida',24,.62,{emocao:'furioso'});m.p.qb=b.t-.36;fx('tremor',b.t-.36,{x:50,tam:.6});som('grave',b.t-.36,.7)}else b.vai(m.alta?'rolar':'saltarobstaculo',26,.85,{emocao:'furioso'});ant=b.x});
   a.vai('mortalfrente',14,1);const tf=a.t;a.faz('pousoheroi',1.1);a.faz('cintura',1.5,{emocao:'convencido',olhar:'esq'});cam('medio',tf+.9,A,{mov:'orbita'})}
  if(tipo==='percurso'){a.vai('duplomortal',14,1.45);const tf=a.t;a.faz('pousoheroi',1.1);a.faz('vitoria',1.8);fx('confete',tf+1.2,{alvo:A});cam('medio',tf+.7,A)}
  if(tipo==='fuga'){marcos.forEach((m,i)=>{fx('explosao',m.t+.5,{x:m.x-16,tam:1+i*.15});m.p.qb=m.t+.58});if(N>2)fx('meteoros',marcos[1].t+.3,{x:marcos[1].x});a.vai('correr',5,.3,{emocao:'apavorado'});[0,.3,.55,.85].forEach((d,k)=>fx('explosao',a.t-.15+d,{x:a.x-12+[0,-14,6,-4][k],tam:[1.5,1,1.1,1.3][k]}));fx('tremor',a.t,{x:50,dur:1.4});a.vai('fugirexplosao',20,1.6);const tf=a.t;a.faz('pousoheroi',1.2);a.faz('ofegante',1.8,{emocao:'aliviado'});fx('fumaca',tf+.2,{x:a.x-26,tam:1.6});cam('medio',tf+.8,A,{mov:'debaixo'})}
  cam('distante',.05,A,{mov:'aproxima'});cam('medio',marcos[0].t-.45,A,{mov:'mao'});cam(N>3?'distante':'aberto',marcos[0].t+.62,A);if(N>3){cam('grupo',marcos[2].t-.5,A,{mov:'inclina'});cam('aberto',marcos[2].t+.7)}
  cen.pecas.push(...pecas);return{id:uid(),acaoM:tipo,cenario:cen,origem:o.origem||{},transicao:'corte',camera:'seguir',largura:250,foco:A,filtro:o.filtro||'nenhum',ambiente:'auto',pos,eventos:fechaCam(ev)}}
 // lutas: os dois ficam no meio, sem móveis na frente
 cen.pecas=cen.pecas.filter(p=>FUNDOP.has(p.tipo)||p.x<17||p.x>83||(p.y||0)>50);const longe=tipo==='poderes',gp=n=>P.personagens.find(p=>p.nome===n),hz=P?.formato==='16:9',G=Math.max(18,(meiaLarg(gp(A),hz)+meiaLarg(gp(B),hz))*1.02),xa=longe?22:lim(50-G/2,8,41),xb=longe?78:lim(xa+G,59,92);pos[A]=xa;pos[B]=xb;let t=.15;const e=(q,a,dt,dur,m={})=>ev.push({id:uid(),quem:q,acao:a,t:t+dt,dur:dur||ACOES[a][1],...m});
 cam('aberto',.05);
 if(tipo==='luta'){e(A,'guarda',0,1.1);e(B,'provocar',0,1.1,{alvo:A,emocao:'maligno'});cam('close',.55,B);t+=1.15;
  const L=[
   (X,Y)=>{e(X,'combo',0,1.35,{alvo:Y});e(Y,'bloquear',0,1.25,{emocao:'esforço'});return 1.4},
   (X,Y)=>{e(X,'rasteira',0,.9,{alvo:Y});e(Y,'mortaltras',.08,1.05);return 1.2},
   (X,Y)=>{e(X,'chutetornado',0,1.05,{alvo:Y});e(Y,'levargolpe',.52,.75);fx('tremor',t+.52,{x:50,dur:.4,tam:.7});return 1.35},
   (X,Y)=>{e(X,'cortegiratorio',0,1.05,{alvo:Y});e(Y,'matrix',0,1.45,{alvo:X});fx('impacto',t+.3);return 1.5},
   (X,Y)=>{e(X,'gancho',0,.85,{alvo:Y});e(Y,'esquivar',.1,.7,{alvo:X});e(Y,'chutar',.85,.7,{alvo:X});e(X,'levargolpe',1.2,.7);fx('pow',t+1.2,{alvo:X,tam:.6});return 1.9},
   (X,Y)=>{e(X,'socochao',0,1.35);e(Y,'pular',.35,.95,{emocao:'chocado'});fx('ondasolo',t+.74,{alvo:X});return 1.45}];
  const l=mistL(L).slice(0,o.curta?2:4);l.forEach((f,i)=>{const v=i%2;cam(['medio','distante','grupo','aberto'][i%4],t,v?A:B,{mov:['orbita','aproxima','inclina','chicote'][i%4]});t+=f(v?B:A,v?A:B)});
  cam('close',t,A);e(A,'carregar',0,.95,{emocao:'esforço'});e(B,'guarda',0,.9,{emocao:'medo'});t+=1;cam('grupo',t,B,{mov:'orbita'});e(A,'chutemortal',0,1.15,{alvo:B});fx('flash',t+.4,{alvo:B});fx('estilhacos',t+.42,{alvo:B});ev.push({id:uid(),quem:B,acao:'arremessado',t:t+.44,dur:1.15,para:90});t+=1.5;e(A,'cintura',0,1.6,{emocao:'convencido'});fx('estrelas',t+.1,{alvo:B});cam('medio',t+.1,A)}
 else{e(A,'carregar',0,1.7,{cor:'#5cc8ff'});e(B,'carregar',.2,1.7,{cor:'#ff5a3a',emocao:'furioso'});cam('close',.5,A);cam('close',1.15,B);t+=1.9;cam('distante',t,null,{mov:'aproxima'});
  e(B,'rajada',0,1.6,{alvo:A,cor:'#ff5a3a'});e(A,'matrix',.35,1.5,{alvo:B});fx('riscos',t+.6);t+=1.9;e(A,'mortalfrente',0,1.05,{para:xa+10});fx('meteoros',t+.1,{alvo:A,tam:1.1});t+=1.15;
  cam('medio',t,A);e(A,'magia',0,1.5,{alvo:B,cor:'#5cc8ff',emocao:'determinado'});t+=.7;cam('aberto',t);e(B,'bloquear',0,.8,{emocao:'esforço'});fx('escudo',t,{alvo:B,dur:1});fx('vidro',t+.75,{alvo:B});t+=1;
  e(A,'rajada',0,1.9,{alvo:B,cor:'#7fe0ff',emocao:'furioso'});fx('eletrico',t,{alvo:A});fx('flash',t+.95,{alvo:B});fx('explosao',t+1,{alvo:B,tam:1.5});fx('tremor',t+1,{x:50,dur:1.2});ev.push({id:uid(),quem:B,acao:'arremessado',t:t+1,dur:1.2,para:94});t+=2.2;e(A,'vitoria',0,1.8);fx('fumaca',t,{x:88,tam:1.4});cam('medio',t+.1,A)}
 return{id:uid(),acaoM:tipo,cenario:cen,origem:o.origem||{},transicao:'corte',camera:'fixa',filtro:o.filtro||'nenhum',ambiente:'auto',pos,eventos:fechaCam(ev)}}
function duplaAcao(pede=[]){const ps=P.personagens.filter(p=>p.nome!=='M'),h=pede[0]||ps.find(p=>p.nome===P.ctxN?.H)||ps[0],v=pede[1]||ps.find(p=>p.nome==='V'&&p!==h)||ps.find(p=>p!==h&&!TURMA.some(([n])=>n===p.nome));return[h?.nome,v?.nome]}
function poeCenaAcao(tipo,A,B,lug,o={}){const i=Math.max(0,cIdx()),c=P.cenas[i];let A1=A,B1=B;faz(()=>{if(!A1){A1='Léo';P.personagens.push(visual(A1,{modelo:'Menino'},P.personagens.length))}if(TACAO[tipo][2]>1&&(!B1||B1===A1)){B1='Rival';if(!P.personagens.some(p=>p.nome===B1)){const d=descreve('ninja vermelho')||{modelo:'Ninja'},n=visual(B1,d,P.personagens.length),m=P.personagens.find(p=>p.nome===A1);if(m&&!m.bicho&&!n.bicho)n.corpo=m.corpo;P.personagens.push(n)}}
  const ce=lug?PRESETS[lug]:c.cenario,n=cenaAcao(tipo,A1,B1,{cenario:ce,origem:lug?{base:lug}:c.origem,filtro:c.filtro,...o});const fim=c.eventos.some(e=>e.acao==='creditos');P.cenas.splice(i+1,0,n);if(fim)poeCreditos(P);if(P.musica==='nenhuma'&&!P.musicaAudio)P.musica='ação';sel=null;T=t0c(i+1)+.05});return i+1}
function dlgAcao(){parar();const nm=P.personagens.map(p=>p.nome),[a0,b0]=duplaAcao();let tp='perseguicao',A=a0||nm[0],B=b0||'',lg='';const cx=h('div',{class:'escolha'}),cfg=h('div',{}),pinta=()=>{poe_(cx,Object.entries(TACAO).map(([k,v])=>h('button',{'aria-pressed':tp===k,class:tp===k?'p':'',onclick:()=>{tp=k;pinta()}},h('b',{},v[0]),h('span',{},v[1]))));poe_(cfg,h('div',{class:'r'},campo('Quem',opc(nm,A,v=>{A=v})),TACAO[tp][2]>1&&campo('Contra',opc(['',...nm],B,v=>{B=v},v=>v||'Um rival novo'))),campo('Lugar',opc(['',...Object.keys(PRESETS).filter(k=>k!=='vazio')],lg,v=>{lg=v},v=>v?NOMEPRE[v]:'O mesmo da cena atual')))};pinta();
 abre(h('h2',{},'Cena de ação'),h('p',{class:'m'},'Entra logo depois da cena atual, com movimentos, câmera, efeitos e sons. Cada vez sai diferente.'),cx,cfg,h('div',{class:'r',css:'margin-top:12px'},h('button',{onclick:()=>dlg.close()},'Cancelar'),h('button',{class:'p',onclick:()=>{dlg.close();const i=poeCenaAcao(tp,A,B,lg);irPara(t0c(i)+.02);tocar();aviso('Cena de ação adicionada. Se não gostar, toque em Desfazer e tente de novo.',5000)}},'Adicionar e assistir')))}
// pedidos pelo chat
const RACAO=[['perseguicao',/persegui|corre(r)? atras/],['poderes',/duelo|batalha de poder|luta de poder|poderes/],['fuga',/\bfuga\b|explosoes|fugindo/],['percurso',/parkour|obstaculo|percurso/],['luta',/\bluta|\bbriga|combate|batalha|porrada/],['luta',/cena de acao|sequencia de acao|mais acao/]];
const generico=t=>{const H=P.personagens.find(p=>p.nome===P.ctxN?.H)||P.personagens[0],V=P.personagens.find(p=>p.nome==='V')||P.personagens.find(p=>p!==H);if(/\b(vila|vilao|dragao|monstro|robo|bruxa|fantasma|inimig[oa]|rival)\b/.test(t)&&V)return[V];if(/\b(menin[oa]|garot[oa]|heroi|heroina|protagonista|personagem principal|el[ea])\b/.test(t)&&H)return[H];return[]};
const editaB=edita;edita=function(txt,t){const nov=/\b(video|historia|animacao|filme|curta)\b/.test(t)&&!/\b(no|ao|neste|nesse|do) (video|filme)|na historia\b/.test(t);if(!nov&&(/\b(cena|sequencia|momento|parte)s? (de |com |da )?(uma |um )?(acao|luta|briga|persegui\w*|fuga|parkour|duelo|batalha|combate|obstaculos|explosoes)/.test(t)||/\b(adicion|inclu|acrescent|colo[cq]|bot[ae]|ponha|poe|quero|cri[ae]|faz|faca)\w*\b.{0,30}\b(persegui\w*|luta|briga|duelo|parkour|percurso|fuga|batalha|combate)\b/.test(t))){const tp=RACAO.find(([,r])=>r.test(t))?.[0]||'luta',ps=quais(t),[A,B]=duplaAcao(ps),lg=lugarDe(t).base,i=poeCenaAcao(tp,A,B,lg);mudou();return{t:`Coloquei uma cena de ação: **${TACAO[tp][0].toLowerCase()}**${lg?' em '+NOMEPRE[lg]:''}. Ela é a cena ${i+1} e dura ${durCena(P.cenas[i]).toFixed(0)} segundos.`,v:1,s:['Desfazer',{r:'Outra cena de ação',f:'acao'},...SUG2().slice(0,2)],depois:()=>irPara(t0c(i)+.05)}}
 {const ex=EMOCOES.find(k=>new RegExp('\\b'+sa(k).replace(/o$/,'[oa]')+'\\b').test(t)&&k!=='neutro')||null,ps=quais(t).length?quais(t):generico(t);if(ex&&ps.length&&/\b(cara|rosto|expressao|express\w+|deix|fic|faz|faca|com)\w*/.test(t)&&!/\b(vilao|cena de)\b/.test(t)){const c=cena(),n=ps[0].nome,h0=JSON.stringify(P),l=c.eventos.filter(e=>e.quem===n);if(l.length)l.forEach(e=>e.emocao=ex);else c.eventos.push({id:uid(),quem:n,acao:'parado',t:0,dur:Math.max(1.5,durCena(c)-.1),emocao:ex});hist.push(h0);fut=[];mudou();return{t:`${n} ficou com cara de ${ex} na cena ${cIdx()+1}.`,v:1,s:['Desfazer',...SUG2().slice(0,3)],depois:()=>irPara(t0c(cIdx())+.6)}}}
 return editaB(txt,t)};
if(typeof acoesChip!=='undefined')acoesChip.acao=()=>dlgAcao();
// o texto do narrador pode ser regerado sem perder as cenas de ação
const remontaB=remontaN;remontaN=function(){const g=P.narrado?P.cenas.map((c,i)=>c.acaoM&&[i,c]).filter(Boolean):[];remontaB();if(g.length){for(const[i,c]of g)if(c.eventos.every(e=>especial(e.quem)||P.personagens.some(p=>p.nome===e.quem)))P.cenas.splice(Math.min(i,P.cenas.length),0,c);mudou()}};
// história narrada com pedido de ação ganha uma sequência de ação contada pelo narrador
const NACAO={corre:['Aí começou a perseguição. | H arrancada ~começou; V correr ~perseguição; :V furioso; *riscos ~perseguição; !aberto','Primeiro, um salto por cima do muro. | +muro; H saltarobstaculo ~salto; #whoosh ~salto','Depois, por baixo da barreira. | +barreira; H deslizar ~baixo','Tudo explodiu logo atrás. | H fugirexplosao ~explodiu; *explosao ~explodiu; *fogo ~explodiu; *tremor ~explodiu; !aberto','E o pouso foi de herói. | H pousoheroi ~pouso; !medio H'],luta:['Os dois se encararam. | H guarda; V provocar; :V maligno; *riscos; !aberto','Veio um combo atrás do outro. | V combo H ~combo; H bloquear ~combo; *centelhas H ~outro','Um golpe passou raspando. | V cortegiratorio H ~golpe; H matrix ~golpe; *impacto ~raspando','A resposta foi um mortal com chute. | H chutemortal V ~mortal; V arremessado ~chute; *tremor ~chute; !aberto','O chão ainda tremia. | V parado; :V tonto; *poeira V; H ofegante; !aberto'],solo:['Era correr ou correr. | H arrancada ~correr; *riscos ~correr; !aberto','Um salto por cima das caixas. | +pilha de caixas; H saltarobstaculo ~salto','Um mortal, sem nem pensar. | H mortalfrente ~mortal; !aberto','Por baixo da barreira, raspando. | +barreira; H deslizar ~baixo; *centelhas H ~raspando','E o pouso foi de herói. | H pousoheroi ~pouso; !medio H']};
const CONFR=/\b(enfrent\w+|contra|lut(a|am|ando|ar|ou)|fog(e|em|ir)|fug(ir|iu|indo)|persegu\w+|atac\w+|briga\w*|derrot\w+|batalha|duelo|combate|desafi\w+)\b/;
// herói contra vilão: o pedido vira o centro da história, com ação de verdade
TTEMA.embate=c=>`${cap2(c.E)}. | ${c.lc}; ${c.foge?'H correr; V correr':'H guarda; V provocar H'}; :V furioso; :H ${c.foge?'medo':'determinado'}; *riscos; #tadum; !aberto
Mas isso começou um pouco antes. | *glitch ~antes; H chamar ~começou; !medio H
${c.D.pl}
${c.O.pl}
${c.ali}Naquele dia, {v} chegou sem avisar. | ${c.lc}; V entrar ~chegou; :V maligno; #grave ~chegou; *tremor ~chegou; !aberto
Todo mundo correu. | M correr ~correu; *poeira ~correu; !distante afasta
Menos {H}. | H cintura; :H determinado; !close H debaixo
${c.O.fa}
###
{Vc} atacou primeiro. | V investida H ~atacou; H esquivar ~primeiro; *riscos ~atacou; !aberto
Um salto por cima do muro. | +muro; H saltarobstaculo ~salto; #whoosh ~salto
Outro, por baixo da barreira. | +barreira; H deslizar ~baixo
A resposta foi um mortal com chute. | H chutemortal V ~mortal; V levargolpe ~chute; *tremor ~chute; !aberto
{Vc} nem piscou. | V provocar ~piscou; :V convencido; !close V aproxima
E arremessou um barril, como quem joga uma bolinha. | +barril; V lancarpeca barril H ~arremessou; H esquivar ~joga; !aberto
Um golpe só, e {H} foi parar longe. | V pisotear ~golpe; H arremessado ~parar; *choque H ~golpe; !aberto
Doeu. | H parado; :H dor; #grilosilencio; !close H
Mas quem cai num pulo, levanta num pulo. | H pulolevantar ~levanta; :H determinado; #whoosh ~levanta; !medio H
${c.D.ut}
${c.O.parar}
${c.fim({feliz:`{Vc} parou, e olhou bem. | V parado; :V confuso; !close V
Ninguém nunca tinha ficado até o fim da luta. | H ofegante ~fim; V concordar ~fim; !aberto
Hoje, {v} treina com {H} toda quinta. | ${c.lc}; H combo V ~treina; V bloquear ~treina; *centelhas V ~quinta; !aberto
E ainda perde. | V cair ~perde; H rir ~perde; :H gargalhada; !aberto`,triste:`{Vc} caiu devagar. | V cair ~caiu; *poeira V ~devagar; #triste; !aberto
Antes de ir embora, pediu desculpa. | V chorar ~desculpa; !close V
{H} ganhou. E não comemorou. | H parado; :H emocionado; #triste ~comemorou; !close H
Toda tarde, {H} volta ao mesmo lugar. E espera. | ${c.lc}; H sentar ~volta; #triste; !medio H`,virada:`{Vc} caiu, e uma máscara rolou no chão. | V cair ~caiu; *poeira V ~caiu; #ding ~máscara; !aberto
Embaixo dela, tinha o rosto de {H}. | *glitch ~rosto; H assustar ~rosto; :H chocado; #tadum ~rosto; !close H
Eu precisava saber se a gente conseguia, falou. | V chamar ~precisava; :V aliviado; !close V
Porque lá longe, alguma coisa rugiu. Bem maior. | *tremor ~rugiu; H assustar ~rugiu; :H apavorado; #rugido ~rugiu; !aberto`})}
${c.O.ec}`;
const leTemaB=leTema;leTema=function(txt,S){const T=leTemaB(txt,S);if(T&&S.her&&S.vil&&CONFR.test(sa(txt))){T.tipo='embate';T.E=T.E.replace(/\s+(numa|em uma|num|em um|na|no)\s+(hist[oó]ria|v[ií]deo|cena|filme|anima[cç][aã]o)(\s+de\s+\S+)?\s*$/i,'')}return T};
function poeAcaoN(tx,S,p){if(S.tema?.tipo==='embate'&&S.trama==='tema')return tx;const t=sa(S.txt||'');if(!/\b(acao|lut\w+|persegui\w*|persegue|fuga|foge|parkour|batalha|duelo|brig\w+|combate|explos\w+|ninja|heroi)\b/.test(t)||S.cid&&!/\b(acao|luta|persegui\w*|batalha|parkour)\b/.test(t))return tx;const l=tx.split('\n'),tv=l.some(x=>/(^|[;|]\s*)V /.test(x.split('|')[1]?'|'+x.split('|')[1]:'')),k=!tv?'solo':/persegu|fug|fog|corr/.test(t)?'corre':'luta';let i=l.map((x,j)=>/\|.*\bV\b/.test(x)?j:-1).filter(j=>j>l.length*.42&&j<l.length-4)[0];if(i==null)i=Math.floor(l.length*.62);while(i<l.length-1&&/^\s*#/.test(l[i]))i++;const cam=(l[i].match(/@[^;|]+/)||[])[0];const q=[...NACAO[k]];l.splice(i+1,0,...q);return l.join('\n')}
