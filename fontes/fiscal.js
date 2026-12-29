// ===== CONFERENTE: a história tem que ser sobre o que a pessoa pediu =====
// trama feita em volta da própria frase do pedido, quando nenhuma outra serve
const TTEMA={
evento:c=>`${c.pres?'Nesta cidade,':sorte(['Foi numa terça-feira que','Foi bem cedo que'])} ${c.E}. | ${c.lc}; ${c.kp}; M assustar; #misterio; !aberto
No começo, todo mundo achou bonito. | M aplaudir ~bonito; ${c.kp}; !aberto
A Dona Rosa vendeu camiseta ${c.dk2}. | @comercio; Dona Rosa chamar ~vendeu; +balcao; !medio Dona Rosa
No terceiro dia, ninguém achava mais graça. | ${c.lc}; M bracoscruzados ~graça; ${c.kp}; !aberto
O prefeito falou que isso era problema de outra cidade. | Prefeito negar ~problema; !medio Prefeito
{H} foi a única pessoa que ficou olhando. | H procurar ~olhando; ${c.kp}; !medio H
${c.D.pl}
${c.O.pl}
${c.ali}Tinha um padrão. Acontecia sempre no mesmo lugar. | #misterio ~lugar; H pensar ~padrão; *ideia H ~padrão; !close H
${c.O.fa}
###
Então {H} fez o que ninguém tinha feito. Perguntou. | H chamar ~perguntou; ${c.kp}; !medio H
O que você quer?, {H} falou para ${c.k}. | H chamar ~quer; ${c.kp}; #misterio; !close H
Tudo parou. | *flash ~parou; M parado; #grilosilencio ~parou; !aberto
E ${c.k} respond${c.pl?'eram':'eu'}. | *luzdivina ~respond; ${c.kp}; H assustar ~respond; #tadum ~respond; !medio H
Não com palavras. Com um caminho. | H assustar ~caminho; *magico ~caminho; !aberto
${c.D.ut}
O caminho acabava numa porta que {H} conhecia. | +porta; H assustar ~porta; #misterio ~conhecia; !medio H
${c.O.abrir}
${c.fim({feliz:`Atrás dela, tinha uma promessa que a cidade esqueceu de cumprir. | +porta; *luzdivina ~promessa; H procurar ~promessa; !aberto
Era só isso que ${c.k} queria${c.pl?'m':''} lembrar. | ${c.kp}; H concordar ~lembrar; !close H
Cumpriram no mesmo dia, com três anos de atraso. | ${c.lc}; M comemorar ~cumpriram; *confete ~dia; !aberto
Agora ${c.k} ${c.pas}, mas só quando alguém esquece. | ${c.kp}; H rir ~esquece; #ding ~esquece; !aberto`,triste:`Atrás dela, tinha um bilhete de despedida. | +porta; H ler ~bilhete; #triste ~despedida; !medio H
${c.K} só tinha${c.pl?'m':''} vindo dizer tchau. | ${c.kp}; H chorar ~tchau; #triste ~tchau; !close H
No dia seguinte, tudo voltou ao normal. | ${c.lc}; M comemorar ~normal; !aberto
{H} ainda olha para o mesmo lugar, todo dia. | H procurar ~olha; #triste; !close H`,virada:`Atrás dela, estava {H}. Um pouco mais velh{o}. | *glitch ~estava; H assustar ~atrás; #tadum ~velh; !close H
Fui eu que comecei tudo isso, falou. Amanhã. | *flash ~amanhã; H assustar ~amanhã; !medio H
Faltavam dez minutos para a meia-noite. | #misterio; H assustar ~meia; #sino ~meia; !close H`})}
${c.O.ec}`,
pessoa:c=>`${c.E}. | ${c.lc}; H parado; ${c.kp}; #misterio; !medio H
${c.ap}
Quando perguntavam por quê, a resposta era sempre igual: ainda não. | H negar ~não; !close H
${c.D.pl}
No primeiro mês, nada aconteceu. No segundo, menos ainda. | ${c.lc}; H sentar ~nada; ${c.kp}; #misterio; !medio H
${c.O.pl}
${c.ali}{H} conversava com ${c.k} toda noite. | ${c.lc} noite; H chamar ~conversava; ${c.kp}; !medio H
${c.K} nunca respondia${c.pl?'m':''}. É o normal. | ${c.kp}; H ombros ~normal; #grilosilencio ~nunca; !medio H
${c.O.fa}
###
Até a noite em que veio uma resposta. | ${c.lc} noite; H assustar ~resposta; ${c.kp}; #toctoc ~resposta; !medio H
Um barulho pequeno. Igual a uma batida na porta. | H procurar ~barulho; #toctoc ~batida; !close H
{H} bateu de volta. Duas vezes. | H chamar ~bateu; #toctoc ~bateu; !medio H
Do outro lado, três. | #toctoc ~três; H assustar ~três; #tadum ~três; !close H
${c.D.ut}
Vinha de dentro ${c.dk2}. | ${c.kp}; H assustar ~dentro; *magico ~dentro; !medio H
${c.O.abrir}
${c.fim({feliz:`Tinha mais alguém fazendo a mesma coisa, do outro lado. | Nico acenar ~alguém; H assustar ~lado; *luzdivina ~alguém; !aberto
Fazia anos que os dois esperavam o outro começar. | Nico rir; H rir ~esperavam; !aberto
Agora, quando perguntam por quê, {H} aponta para a cadeira do lado. | ${c.lc}; Nico sentar; H apontar ~aponta; +cadeira; !aberto
Ela nunca mais ficou vazia. | Nico acenar; H acenar; *coracoes ~vazia; !aberto`,triste:`Era só o eco. | H assustar ~eco; #triste ~eco; !close H
{H} respondeu mesmo assim, a noite inteira. | H chamar ~respondeu; ${c.kp}; #toctoc; !medio H
E na noite seguinte. E na outra. | ${c.lc} noite; H chamar; #triste; !medio H
Uma vez, o eco começou primeiro. | H assustar ~primeiro; #toctoc ~eco; #misterio ~primeiro; !close H`,virada:`Tinha um bilhete, com a letra de {H}. | H ler ~bilhete; #misterio ~letra; !medio H
Pode parar de esperar, dizia. Deu certo. | H assustar ~certo; *exclamacao H ~certo; !close H
A data era de daqui a trinta anos. | *glitch ~data; H assustar ~anos; #tadum ~anos; !close H
{H} riu, guardou o bilhete, e continuou. | H rir ~riu; H guardar ~guardou; ${c.kp}; !medio H`})}
${c.O.ec}`};
// tira do pedido a frase central e a coisa principal
function leTema(txt,S){let s=txt.replace(/[“”"]/g,'').replace(/\s+/g,' ').trim().replace(/^(por favor,?\s*)?(quero|queria|gostaria de|me d[aá]|crie|cria|criar|gere|gera|gerar|fa[cç]a|faz|fazer|conte|conta|escreva|invente|monte|imagine)\s+/i,'').replace(/^(que\s+)?(voc[eê]\s+)?(crie|gere|fa[cç]a|conte)\s+/i,'').replace(/^(um |uma |o |a )?(hist[oó]ria|v[ií]deo|anima[cç][aã]o|curta|filme|epis[oó]dio|conto|roteiro)( narrad[oa]| curt[oa]| engra[cç]ad[oa]| assustador[a]?| de (terror|com[eé]dia|aventura|suspense|a[cç][aã]o|fantasia))*\s*(em que|onde|que fala|que conta|sobre|de|com|:|na qual|no qual|d[oa])?\s*/i,'').replace(/[,.]?\s*(com |e )?(um )?final (feliz|triste|com reviravolta|surpreendente|inesperado).*$/i,'').replace(/[,.]?\s*(de|com) \d+ minutos?.*$/i,'').replace(/[,.]?\s*(em|no estilo) (3d|2d|blocos|palito|massinha|quadrinhos|pixel).*$/i,'').split(/[.!?;\n]/)[0].trim();if(s.length<6)return null;
 const dia=s.match(/^(?:o |no )?dia em que (.+)$/i);if(dia)s=dia[1];const low=s[0].toLowerCase()+s.slice(1),n0=/^(um|uma)\s/i.test(s)&&S.her,res=n0?s.replace(new RegExp('^\\S+\\s+'+S.her.w+'\\s*','i'),''):s;if(n0&&(res.length<5||/^(no|na|em|num|numa)\s+[a-zà-ÿ]+$/i.test(res)&&S.lugar))return null;
 // coisa principal: um substantivo do pedido, com o artigo
 const cand=[...(' '+res+' ').matchAll(/(?<![a-zà-ÿ])(o|a|os|as|um|uma|seu|sua|do|da|no|na|ao|de|em|num|numa|pelo|pela|com)\s+(?:(?:[uú]ltim|primeir|nov|velh|pequen|[uú]nic|outr|enorm|grand|melhor|pior)[a-zà-ÿ]*\s+)?([a-zà-ÿ-]{3,})/gi)].filter(m=>!VAZIAS.test(sa(m[2]))&&!/^(que|dia|vez|todos?|tudo|cada|muito|mais|seu|sua|ele|ela|onde|quando|noite|manha)$/.test(sa(m[2]))&&!/(ando|endo|indo)$/.test(m[2])),m=cand[0];if(!m&&!/\s/.test(res))return null;const w=m?m[2].toLowerCase():res.split(' ').pop().toLowerCase().replace(/[^a-zà-ÿ-]/g,''),ar=m?m[1].toLowerCase():'',pl=/s$/.test(w)&&!/(onibus|lapis|oculos)$/.test(sa(w)),f=/^(a|as|uma|sua|da|na|numa|pela)$/.test(ar)?1:/^(o|os|um|seu|do|no|ao|num|pelo)$/.test(ar)?0:FEMX(w),sem=/^(em|de|com|)$/.test(ar)&&/^(marte|venus|jupiter|saturno|netuno|plutao|deus|natal|carnaval)$/.test(sa(w)),art=sem?'':(f?'a':'o')+(pl?'s':'');const nome=sem?cap2(w):w;
 const vbz=x=>/^(?!tem$|quem$|bem$|sem$|nem$|alem$|homem$|jovem$|viagem$|imagem$).*(aram|eram|iram|am|em|ou|iu|eu)$/.test(sa(x))&&x.length>3||!!PRESV[sa(x)],temV=p=>p.split(' ').slice(1).some(vbz);let pres=false,E=low;if(n0){const vb=res.split(' ')[0],adj=/(ado|ido|ada|ida|inho|inha|triste|feliz|velho|velha|gigante|preso|presa|perdid[oa])$/i.test(vb)||/^(sem|com|em|no|na|num|numa|de|do|da|dentro|entre)$/i.test(vb);E=cap2(low.split(' ')[0])+' '+S.her.w.toLowerCase()+' '+(/^que\s/i.test(res)?res.replace(/^que\s+/i,''):adj&&temV(res)?res:adj?(/^(com|sem)$/i.test(vb)?'vivia ':'estava ')+res:res)}
 E=E.replace(/\s+$/,'').replace(/\bmarte\b/g,'Marte');const verbo=/(ou|eu|iu|ava|ia|am|a|e|em)$/;const ps=dia||!n0?E.split(' ').slice(1).find(x=>/(ou|eu|iu|aram|eram|iram)$/.test(sa(x))):null;return{tipo:n0?'pessoa':'evento',pres:!n0&&!dia&&!ps&&temV(E),E:n0||dia||ps||temV(E)?E:'surgi'+(/^(os|as|uns|umas)\s/i.test(E)?'ram ':'u ')+E,k:(art?art+' ':'')+nome,dk2:sem?'de '+nome:(({a:'da ',o:'do ',as:'das ',os:'dos '})[art]||'de ')+nome,w,pas:'volta',pl}}
// lista do que foi pedido, com o que apareceu ou não
function corpusP(){const lug=P.cenas.map(c=>nomeLugar(c.origem||{})+' '+(c.cenario?.ceu||'')).join(' ');return sa(P.cenas.map(c=>c.eventos.filter(e=>e.acao==='falar').map(e=>e.texto).join(' ')).join(' ')+' '+P.personagens.map(p=>[p.nome,p.bicho==='criatura'?'monstro '+p.tema:p.bicho||p.especie,p._m||'',p.detalhe||''].join(' ')).join(' ')+' '+lug+' '+P.titulo)}
const raizP=w=>{const r=sa(w);return r.slice(0,Math.max(4,Math.min(6,r.length-2)))};
function faltaEm(txt,corpo){return[...new Set(txt.replace(/[^\p{L}\s-]/gu,' ').split(/\s+/).filter(w=>w.length>3&&!VAZIAS.test(sa(w))))].filter(w=>!corpo.includes(raizP(w)))}
function confereP(S){const c=corpusP(),tem=w=>!w||sa(w).split(' ').filter(x=>x.length>2).some(x=>c.includes(raizP(x)))||sa(w).length<4&&c.includes(sa(w)),l=[],p=(n,ok)=>{if(n&&!l.some(x=>sa(x.n)===sa(n)))l.push({n,ok:!!ok})};
 if(S.tema)p(S.tema.E.replace(/^surgi(u|ram) /,''),faltaEm(S.tema.E,c).length===0);if(S.iv){p('chegada de '+S.iv.v,tem(S.iv.v));if(S.iv.de)p('feito de '+S.iv.de,tem(S.iv.de))}else if(S.cid&&S.R)p(S.R,S.t?tem(S.t.x)&&(!S.t.poder||/poder/.test(c)):faltaEm(S.R,c).length<2);for(const m of S.mais||[])p(m.replace(/^(mas|e|por[eé]m|s[oó] que|at[eé] que|ent[aã]o|a[ií])\s+/i,''),faltaEm(m,c).length<=Math.floor(m.split(' ').filter(w=>w.length>3&&!VAZIAS.test(sa(w))).length*.4));
 if(S.her)p(S.her.am?S.her.w:S.her.f,tem(S.her.w)||/^(menin|garot)/.test(sa(S.her.w)));if(S.nome)p('nome '+S.nome,tem(S.nome));if(S.vil)p(S.vil.f,tem(S.vil.w));if(S.ali)p(S.ali.am?S.ali.w:S.ali.f,tem(S.ali.w));if(S.objL)p(S.objL.n,tem(S.objL.n));if(S.obj)p(OBJ[S.obj].n,tem(OBJ[S.obj].n));if(S.det)p(DET[S.det].n,true);if(S.x&&!S.xi)p(S.x.join(' '),tem(S.x[1]));if(S.quer)p(S.quer,tem(S.quer));if(S.dom)p(`${S.dom.x} que ${S.dom.Y}`,tem(S.dom.x));if(S.dote)p(S.dote,tem(S.dote));if(S.lugar)p(NOMEPRE[S.lugar].toLowerCase(),P.cenas.some(q=>q.origem?.base===S.lugar));if(S.fim)p('final '+({feliz:'feliz',triste:'triste',virada:'com reviravolta'})[S.fim],true);
 const dito=sa(l.map(x=>x.n).join(' '));for(const w of faltaEm(S.txt||'',c).slice(0,4))if(!dito.includes(raizP(w)))p(w,false);return l}
const textoConf=l=>l.length?'**Conferi com o seu pedido:** '+l.map(x=>(x.ok?'✓ ':'✗ ')+x.n).join('  ·  '):'';
// versão do app: tenta várias histórias e fica com a mais fiel
function maisFiel(S){if(PREF.risca===0||S.seed)return;const nota=q=>{const c=sa(q.tx.replace(/\|[^\n]*/g,'')+' '+Object.values(q.el).join(' ')+' '+q.H+' '+(q.hd||'')+' '+(S.lugar?NOMEPRE[S.lugar]:''));return faltaEm(S.txt||'',c).length};let m=null;for(let i=0;i<8;i++){const c=JSON.parse(JSON.stringify(S));let q;try{q=planeja(c)}catch(e){console.warn(e);continue}const n=nota(q);if(!m||n<m.n)m={n,c};if(!n)break}
 // sobrou coisa importante e a trama inventou um assunto? então a história passa a ser sobre a frase do pedido
 if(m&&m.n&&!S.cid&&!S.dom&&!S.dote&&!S.quer&&S.alvo!=='duo'&&(!S.x||m.c.xi)){const T=leTema(S.txt||'',S);if(T){const c={...JSON.parse(JSON.stringify(S)),tema:T,alvo:'tema'};try{const n=nota(planeja(c));if(n<m.n)m={n,c}}catch(e){console.warn(e)}}}
 if(m)Object.assign(S,m.c)}
// versão com IA: outra leitura compara pedido e roteiro, e manda corrigir
async function auditaIA(txt,bruto){const t=await gemini('Você confere se um roteiro cumpre um pedido. Seja rigoroso e literal. Responda só com JSON: {"itens":[{"n":"exigência curta","ok":true}],"desvio":"o que o roteiro inventou que contradiz ou toma o lugar da ideia pedida, ou vazio"}. Liste cada exigência do pedido: personagens, características, objetos, lugar, regra do mundo, acontecimentos, ordem, tom, final e proibições. Marque ok só se estiver na narração e influenciar a história. O primeiro item é sempre a ação central do pedido (quem faz o quê); marque falso se o roteiro conta outra história, mesmo que cite as mesmas palavras. Em desvio, aponte também turistas, moradores ou multidão comentando sem o pedido ter falado deles.',`PEDIDO:\n"""${txt}"""\n\nROTEIRO:\n${bruto}`),j=JSON.parse(t.match(/\{[\s\S]*\}/)[0]);return{l:j.itens.slice(0,12).map(x=>({n:String(x.n).slice(0,70),ok:x.ok===true})),d:String(j.desvio||'')}}
async function fiscalIA(txt,bruto,escreve){if(PREF.risca===0)return{r:bruto,l:null};let a;try{a=await auditaIA(txt,bruto)}catch(e){console.warn('conferência',e);return{r:bruto,l:null}}const f=a.l.filter(x=>!x.ok).map(x=>x.n);if(!f.length&&a.d.length<=12)return{r:bruto,l:a.l};
 let r2;try{r2=await escreve(`O roteiro abaixo não cumpriu o pedido.\n${f.length?'Faltou: '+f.join('; ')+'.\n':''}${a.d?'Desvio: '+a.d+'\n':''}Reescreva inteiro. A ideia do pedido tem que ser o centro: ela abre, causa o problema e resolve o final.\n\nPEDIDO:\n"""${txt}"""\n\nROTEIRO A CORRIGIR:\n${bruto}`);leIA(r2)}catch(e){console.warn('reescrita',e);return{r:bruto,l:a.l}}
 // confere de novo: só vale ✓ o que foi visto na versão nova
 try{const b=await auditaIA(txt,r2);return{r:r2,l:b.l,cor:1}}catch{return{r:r2,l:null,cor:1}}}
