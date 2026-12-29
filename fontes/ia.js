// ===== IA GRÁTIS LIGADA (opcional): a pessoa usa a própria chave do Google AI Studio =====
const GEM='https://generativelanguage.googleapis.com/v1beta/',GEMP=['gemini-3.8-flash','gemini-4-hydrogen','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite'];
let IA={k:'',on:false,m:''};try{IA={...IA,...JSON.parse(localStorage.getItem('palito-ia')||'{}')}}catch{}
const salvaIA=()=>{try{localStorage.setItem('palito-ia',JSON.stringify(IA))}catch{}pintaPref()},iaOk=()=>IA.on&&IA.k;
const erroIA=(s,b)=>s===400&&/key/i.test(b)||s===401||s===403?'A chave não foi aceita. Confira se copiou inteira.':s===429?'O limite grátis de agora acabou. Tente em um minuto, ou amanhã se continuar.':s>=500?'O serviço da IA está cheio agora.':`A IA respondeu com erro ${s}.`;
const limpaK=k=>String(k||'').replace(/[^\x21-\x7e]/g,'').replace(/^["']+|["']+$/g,'');
// testa a chave pela lista de modelos: responde em instantes, não gera texto e já mostra quais modelos ela pode usar
async function testaIA(k){let r,b,ult='';for(let i=0;i<2;i++){const ab=new AbortController,tm=setTimeout(()=>ab.abort(),12000);try{r=await fetch(GEM+'models?pageSize=1000',{signal:ab.signal,headers:{'x-goog-api-key':k}});b=await r.text();ult=''}catch(e){ult=ab.signal.aborted?'O Google não respondeu. Tente de novo ou troque de rede (Wi-Fi ou dados móveis).':'Não consegui falar com o Google. Confira a internet e se algum bloqueador de anúncios ou VPN está ligado.'}clearTimeout(tm);if(!ult&&r.status<500)break}
 if(ult)throw Error(ult);if(!r.ok)throw Error(erroIA(r.status,b));
 let l=[];try{l=(JSON.parse(b).models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace('models/',''))}catch{}
 const bons=GEMP.filter(m=>l.includes(m));return bons.length?bons:l.filter(m=>/^gemini-.*flash/.test(m)&&!/image|tts|live|audio|preview/.test(m)).reverse().slice(0,4)}
async function gemini(sis,ped,k=IA.k,img){let ult='';const ms=[...new Set([IA.m,...(IA.l?.length?IA.l:GEMP)].filter(Boolean))],fim=Date.now()+180000;for(const m of ms){const falta=fim-Date.now();if(falta<8000)break;const ab=new AbortController,tm=setTimeout(()=>ab.abort(),Math.min(80000,falta));let r,b;try{r=await fetch(GEM+'models/'+m+':generateContent',{method:'POST',signal:ab.signal,headers:{'x-goog-api-key':k,'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:sis}]},contents:[{role:'user',parts:[{text:ped},...(img?[{inlineData:{mimeType:img.slice(5,img.indexOf(';')),data:img.split(',')[1]}}]:[])]}],generationConfig:{maxOutputTokens:32000}})});b=await r.text()}catch(e){clearTimeout(tm);if(ab.signal.aborted){ult='A IA demorou demais para responder.';if(IA.m===m)IA.m='';continue}throw Error('Não consegui falar com a IA. Confira a internet.')}clearTimeout(tm);
  if(r.ok){let t='';try{const j=JSON.parse(b);t=(j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('')}catch{}if(t.trim()){if(IA.m!==m){IA.m=m;salvaIA()}return t}ult='A IA devolveu uma resposta vazia.';continue}
  ult=erroIA(r.status,b);if([404,429,500,503].includes(r.status))continue;throw Error(ult)}throw Error(ult||'A IA não respondeu.')}
const sisIA=()=>`Você é roteirista e diretor de curtas animados em português do Brasil, para todas as idades. Escreve histórias que prendem porque a pessoa quer saber o que acontece com alguém, não porque a cena é esquisita. Nunca usa personagens de marcas ou obras existentes.

Como a história funciona:
0. O pedido é a ideia central. Ela causa o problema e também leva à solução. Se dá para trocar a ideia por outra sem mudar a história, reescreva. Não copie as palavras do pedido.
1. Use tudo o que a pessoa citou: personagens, aparência, lugar, tom, final e o que disse para evitar.
2. O herói quer uma coisa concreta e tem uma falha ou um medo que atrapalha. Alguém ou alguma coisa impede. Mostre o que ele perde se falhar.
3. Cada frase é consequência da anterior: ligue por "por isso" ou "mas", nunca por "e depois". Corte o que puder sair sem fazer falta.
4. Comece no meio do problema. Primeira tentativa falha por causa da falha do herói. No pior momento, ele percebe algo que já estava na história e muda. A saída vem dessa mudança, nunca de sorte, objeto mágico ou poder que apareceu na hora.
5. O antagonista tem um motivo que faz sentido para ele.
6. Mostre em vez de explicar: "ele deixou o prato pronto e não sentou" em vez de "ele estava triste". Só escreva o que dá para ver ou ouvir.
7. O final muda o sentido de algo que já vimos. Pode ser simples e quieto. Não explique a moral.
8. PROIBIDO: piada sem sentido, objeto aleatório com função mágica, comida ou bicho inusitado só para ser engraçado, marca estranha no corpo, animal falante que ninguém pediu, enigma sem resposta, "era tudo um sonho". Objeto só aparece se a história precisar dele de verdade. Humor só quando nasce da situação ou se a pessoa pediu comédia.
9. Tom conforme o pedido: drama é contido, terror cresce devagar, ação tem plano e custo, comédia tem lógica.
10. Antes de responder, revise em silêncio: tudo tem causa? alguém se importaria com este personagem? há contradição de lugar, hora ou roupa? alguma frase sobra?

Como a cena funciona:
- Grupo não é personagem. "Todo mundo", "a cidade", "a turma", "os soldados" são várias pessoas: use M para a multidão ("M correr ~todos") e escreva a palavra no plural na frase. O programa coloca a quantidade certa de figurantes. Nunca crie ELENCO para grupo.
- Ao chegar em um lugar novo, a primeira frase mostra o lugar inteiro (!distante ou !aberto). Depois aproxime: !grupo na conversa, !close na emoção, !detalhe em algo pequeno.
- Toda pessoa, objeto, clima e lugar citado na frase precisa aparecer nas direções dessa frase.
- Quem ouve também reage: dê expressão ou gesto para os dois lados da conversa.
- Dê um motivo para cada gesto. Não repita a mesma ação em frases seguidas.

Frases de narração curtas, de 4 a 11 palavras. Uma frase por linha.

Formato da resposta, só isto, sem comentários:
TÍTULO: ...
HERÓI: Nome = descrição da aparência
ELENCO: Nome = descrição da aparência (uma linha por personagem importante; use V para o vilão)
---
frase do narrador | direções separadas por ;

Direções:
@lugar (${Object.keys(PRESETS).filter(k=>k!=='vazio').map(k=>NOMEPRE[k]||k).join(', ')}); pode ter noite, tarde, manhã ou chuva
Nome ação ~palavra → faz a ação quando o narrador diz a palavra, que precisa estar na frase. H é o herói, M é a multidão. Alvo no fim: "H abracar Ana ~abraço"
=Nome campo valor → muda a aparência daí em diante. Campos: mao, chapeu, costas, rosto, detalhe, cor. "detalhe" aceita ${OP.detalhe.join(', ')}. "rosto" aceita ${OP.rosto.join(', ')}. "mao" aceita ${OP.mao.join(', ')}
+objeto → objeto grande na cena. Sempre que a frase citar um objeto, mostre: ${Object.keys(PECAS).join(', ')}
:Nome expressão ~palavra → muda a cara: ${EMOCOES.join(', ')}. Use em quase toda frase com rosto.
Em cena de ação, use as ações de parkour e luta (saltarobstaculo com +muro ou +barril, deslizar com +barreira, mortalfrente, combo, matrix, chutemortal, arremessado, pousoheroi).
*efeito Nome ~palavra: ${Object.keys(EFEITOS).join(', ')}
#som ~palavra: ${Object.keys(SONS).join(', ')}
^Nome texto → texto sobre a cabeça; ^- apaga
!plano Nome movimento: planos aberto, grupo, medio, close, detalhe, distante, panoramica. Movimento opcional: ${Object.keys(MOVC).join(', ')}. Varie: distante para lugar grande, orbita na ação, inclina na tensão, detalhe para algo pequeno e importante
Interação com o cenário (o objeto reage e o estrago continua nas cenas seguintes): Nome ${Object.keys(FIS).join('|')} objeto Alvo ~palavra. Também: Nome rajada|cuspirfogo|golpear objeto, e *fogo objeto, *gelo objeto, *raio objeto, *tornado, *explosao objeto, *cura objeto (conserta). Exemplos: H quebrar caixa ~quebrei; V lancarpeca barril H ~jogou; H pegarpeca bola ~peguei; *fogo árvore ~fogo. Use quando a história precisar
-  → ninguém em cena, só o objeto
Ações: ${Object.keys(ACOES).join(', ')}
Descrição de aparência: tipo (${Object.keys(MODELOS).slice(0,60).join(', ')}) mais cor, cabelo, roupa, chapéu, óculos, capa, cicatriz, cachecol, medalha, luva.

Exemplo:
A cidade inteira parou para olhar. | @praça; M apontar H ~olhar; :H medo; !distante aproxima
Ela quis correr. Ficou. | H parado; :H determinado; !close H
Você não precisa fazer isso, falou o pai. | Pai negar ~precisa; :Pai triste; !grupo`;
function leIA(r){const x=r.replace(/```\w*/g,''),pg=k=>(x.match(new RegExp('^\\s*\\**'+k+'\\**\\s*:\\s*(.+)$','im'))||[])[1]?.replace(/\*\*/g,'').trim(),el={},h=pg('HER[ÓO]I')||'';for(const m of x.matchAll(/^\s*\**ELENCO\**\s*:\s*(.+?)\s*=\s*(.+)$/gim))el[m[1].trim()]=m[2].trim();const corpo=x.split(/^\s*-{3,}\s*$/m).pop().split('\n').filter(l=>l.trim()&&!/^\s*\**(T[IÍ]TULO|HER[ÓO]I|ELENCO|PLANTADO)\b/i.test(l)&&(/\|/.test(l)||/[.!?…]\s*$/.test(l))).join('\n');if(frasesN(corpo).length<3)throw Error('A IA respondeu em um formato que não consegui ler.');const[n,d]=h.split('=').map(z=>z?.trim());return{tx:corpo,tit:pg('T[IÍ]TULO'),pl:pg('PLANTADO'),el,H:n&&n!=='H'?n.slice(0,18):null,hd:d||''}}
function poeIA(o,S,ini){criaNarrado(o.tx,{min:1,estilo:S.est||undefined,titulo:o.tit||'História',elenco:o.el,heroi:o.H||undefined,modeloH:/menina|mulher|garota|\ba\b/.test(sa(o.hd))?'Menina':'Menino',descH:o.hd,formato:S.vert===false?'16:9':'9:16'});P.alvoMin=S.min;P.pedidoIA=S.txt;refsDepois(S);mudou();const r=respN(`${ini} **${P.titulo}**.`,[...(o.pl?['**O que volta na história:** '+o.pl.replace(/\.$/,'')+'.']:[]),...(o.conf?[textoConf(o.conf)]:[]),...(o.cor?['A primeira versão fugiu do pedido, então a IA reescreveu.'+(o.conf?'':' Não consegui conferir a versão nova.')]:[]),`Duração: ${fmtD(durTotal(P))}.`]);r.s=[...r.s.filter(x=>x.f==='voznarr'),'Deixe o final mais surpreendente','Deixe mais emocionante',...r.s.filter(x=>x.f!=='voznarr')];return r}
const semCliche=txt=>{const us=(PREF.usIA||[]).slice(-10);return`${/rel[oó]gio|\bhoras?\b|ponteiro/i.test(txt)?'':'\nNão coloque relógio nem hora marcada na história.'}${us.length?'\nHistórias já feitas, siga outro caminho: '+us.join('; ')+'.':''}`};
async function criaIA(txt){const S=lePedido(txt),us=CONV.slice(0,8).map(c=>c.t).join('; '),n=Math.round(S.min*31);const r=await gemini(sisIA(),`Pedido da pessoa:\n"""${txt}"""\n${REFS.length?'\nA pessoa anexou imagens que já têm visual pronto no programa; use estes papéis na história: '+REFS.map(r=>PAPREF[r.papel]+': '+(r.nome||r.txt)+(r.papel==="vilao"?' (nome interno V)':r.papel==="heroi"?' (é o HERÓI)':r.papel==="objeto"?' (para mostrar: H mostrarobj img:'+r.id+')':'')).join('; ')+'.\n':''}\nTamanho: cerca de ${n} frases (vídeo de ${nomeMin(S.min)}).${S.min>1?` Não feche a história antes: a virada final só pode vir nas últimas ${Math.min(16,Math.round(n*.2))} frases. No meio, crie episódios ligados por causa e consequência, cada um com um problema novo.`:''}\n${S.cid?'O narrador é o herói e fala em primeira pessoa. A primeira frase apresenta a regra do lugar.':'Escolha a pessoa do narrador que combinar com o pedido.'}${us?`\nNão repita ideias destes vídeos anteriores: ${us}`:''}${semCliche(txt)}`);const fz=await Promise.race([fiscalIA(txt,r,p=>gemini(sisIA(),p)),new Promise(ok=>setTimeout(()=>ok({r,l:null}),100000))]);const o=leIA(fz.r);if(o.tit){PREF.usIA=[...(PREF.usIA||[]).filter(x=>x.length<60),o.tit.slice(0,50)].slice(-10);salvaPref()}o.conf=fz.l;o.cor=fz.cor;return poeIA(o,S,'Criei')}
async function mudaIA(txt){const r=await gemini(sisIA(),`Este é o roteiro atual, chamado "${P.titulo}":\n${P.personagens.slice(0,10).map(p=>`ELENCO: ${p.nome===P.ctxN.H?'H ('+p.nome+')':p.nome} = ${p.bicho||p.especie}`).join('\n')}\n---\n${textoHist}\n\nA pessoa pediu esta mudança:\n"""${txt}"""\n\nReescreva o roteiro inteiro com a mudança, mantendo o que já funciona. HERÓI continua ${P.ctxN.H}.`);return poeIA(leIA(r),{txt,min:P.alvoMin||1,vert:P.formato==='9:16'},'Reescrevi')}
async function segueIA(txt,o={}){const n=Math.round(lim((faltaT()||45)/60,.5,2)*31),r=await gemini(sisIA(),`Roteiro até agora, chamado "${P.titulo}":\n${textoHist}\n\nEscreva a próxima parte, com cerca de ${n} frases, continuando exatamente de onde parou (mesmo lugar, mesmos personagens, mesmos objetos). ${txt?`A pessoa quer que aconteça: """${txt}"""`:'Escolha o melhor caminho.'} ${o.fim||!faltaT()&&/fim|encerr|final/.test(sa(txt))?'Encerre a história.':'Termine com um gancho, sem encerrar.'} A nova parte nasce de uma consequência do que já aconteceu.`),q=leIA(r);return continuarN('',{x:q.tx,el:q.el})}
// painel
async function ligaIA(k,er){k=limpaK(k);if(!k){er.textContent='Cole a chave primeiro.';return false}let n=0;const diz=()=>er.textContent='Testando a chave…'+(n>2?` ${n} s`:'');diz();const rel=setInterval(()=>{n++;diz()},1000);try{const l=await testaIA(k);clearInterval(rel);IA={...IA,k,on:true,m:'',l};er.textContent='';salvaIA();aviso('IA ligada. Agora é só pedir a história no chat.',6000);return true}catch(e){clearInterval(rel);er.textContent=e.message;return false}}
// a caixa da chave fica à vista, em cima do campo de pedido, até a IA ser ligada
function caixaIA(){const C=$('#iacx');if(!C)return;const on=!!iaOk(),min=!!PREF.iaMin;document.body.classList.toggle('iaon',on);C.hidden=on||min;if(on||min||C.firstChild)return;const kk=h('input',{id:'iakey',type:'password',placeholder:'Cole a chave da IA aqui','aria-label':'Chave da IA grátis',autocomplete:'off'}),er=h('div',{class:'iaer','aria-live':'polite'}),lig=h('button',{class:'p',onclick:async()=>{lig.disabled=true;await ligaIA(kk.value,er);lig.disabled=false}},'Ligar IA');kk.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lig.click()}};C.append(h('div',{class:'iat'},h('b',{},'✨ Histórias mais inteligentes com IA grátis'),h('button',{class:'iafx','aria-label':'Minimizar',title:'Minimizar',onclick:()=>{PREF.iaMin=1;salvaPref()}},'✕')),h('div',{class:'ial'},h('a',{href:'https://aistudio.google.com/apikey',target:'_blank',rel:'noopener'},'1. Criar chave grátis ↗'),kk,lig),er,h('button',{class:'iadu',onclick:()=>dlgIAL()},'Como funciona e limites'))}
const abreIA=()=>{if(iaOk())return dlgIAL();PREF.iaMin=0;salvaPref();$('#iakey')?.focus()};
function dlgIAL(msg){parar();const kk=h('input',{type:'password',value:IA.k,placeholder:'Cole a chave aqui','aria-label':'Chave da IA',autocomplete:'off',css:'width:100%'}),er=h('p',{css:'margin:8px 0','aria-live':'polite'});
 abre(h('h2',{},'IA grátis no chat'),msg&&h('p',{},msg),h('p',{},'Com ela ligada, a IA do Google lê o seu pedido e escreve a história inteira aqui no chat. Sem ela, o app usa o próprio criador de histórias, que funciona sem internet.'),h('ol',{css:'padding-left:20px;line-height:1.7'},h('li',{},'Abra o ',h('a',{href:'https://aistudio.google.com/apikey',target:'_blank',rel:'noopener'},'Google AI Studio'),' e entre com a sua conta Google.'),h('li',{},'Crie uma chave. Não precisa de cartão.'),h('li',{},'Cole a chave aqui e toque em Testar e ligar.')),kk,er,
  h('p',{class:'m'},'A chave fica só neste navegador e não vai para a pasta nem para as cópias. No plano grátis há limite por dia, e o Google pode usar os textos para melhorar os produtos dele: não escreva dados pessoais nos pedidos.'),
  h('div',{class:'r rw',css:'justify-content:space-between;margin-top:12px'},h('div',{class:'r'},IA.k&&h('button',{onclick:()=>{IA={k:'',on:false,m:''};salvaIA();dlg.close();aviso('Chave apagada.')}},'Apagar a chave'),IA.k&&h('button',{onclick:()=>{IA.on=!IA.on;salvaIA();dlg.close();aviso(IA.on?'IA ligada.':'IA desligada. O app cria sozinho.')}},IA.on?'Desligar':'Ligar')),h('div',{class:'r'},h('button',{onclick:()=>dlg.close()},'Fechar'),h('button',{class:'p',onclick:async()=>{if(await ligaIA(kk.value,er))dlg.close()}},'Testar e ligar'))))}
