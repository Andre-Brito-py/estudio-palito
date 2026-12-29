const{chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1366,height:768}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,500)));
await pg.goto('file:///home/claude/estudio-palito.html');await pg.waitForTimeout(1200);
const L=()=>pg.evaluate(()=>{const m=P.chat||P.conversa||[];return JSON.stringify({n:P.cenas.length,d:Math.round(durTotal(P)),fim:P.spec?.S.fim,on:P.spec?.on,tit:P.titulo,vil:P.spec?.S.vil?.f})});
const ult=()=>pg.evaluate(()=>JSON.stringify(MSGS.at(-1)).slice(0,520));
const inp=await pg.evaluate(()=>[...document.querySelectorAll('textarea')].filter(e=>e.offsetParent).map(e=>e.id));console.log(inp);
const diz=async t=>{await pg.fill('#'+inp[0],t);await pg.press('#'+inp[0],'Enter');await pg.waitForTimeout(2500);console.log('>>',t,'\n  ',await L(),'\n',(await ult()).replace(/\n+/g,' | '))};
await diz('Uma menina com guarda-chuva vermelho enfrenta um dragão que roubou o sol');
await diz('final triste');await diz('troque o vilão por um robô gigante');await diz('troque o objeto por um espelho');await diz('muda para um violino mágico');await diz('outra versão');
await diz('Nesta cidade, quem mente vira pedra');
// durações
console.log(await pg.evaluate(()=>{const o=[];for(const p of['Nesta cidade, ninguém pode rir','Um pinguim quer ser cantor','Uma menina procura o sol roubado por um dragão','Um gato no escritório'])for(const m of[1,2,3,5,10]){PREF.min=m;const S=lePedido(p);S.min=m;criaEnredo(S);const f=P.cenas.map(c=>c.eventos[0].texto);o.push(p.slice(0,28)+' '+m+'min -> '+(durTotal(P)/60).toFixed(1)+' rep '+(f.length-new Set(f).size)+' '+JSON.stringify(confere()))}PREF.min=1;return o.join('\n')}));
// IA simulada
await pg.evaluate(()=>{IA.k='x'.repeat(39);IA.on=true;window._n=0;window._f=window.fetch;window.fetch=async(u,i)=>{if(!/generativelanguage/.test(u))return _f(u,i);_n++;window._u=(window._u||[]).concat(u.replace(/.*models\//,''));if(window._modo==='429')return new Response('{"error":{"message":"quota"}}',{status:429});if(window._modo==='ruim')return new Response('{"error":{"message":"API key not valid"}}',{status:400});if(_n===1)return new Response('{"error":{}}',{status:429});return new Response(JSON.stringify({candidates:[{content:{parts:[{text:'TÍTULO: A bota\nHERÓI: Nina, menina com luva vermelha\nNesta cidade, ninguém tem sombra. | @praça; M assustar ~sombra; !aberto\nMeu nome é Nina. | H acenar; !close H\nEu tenho uma luva. | H apontar\nEla brilhou. | *luzdivina H\nE a sombra voltou. | M comemorar'}]}}]}))}});
for(const m of['ok','429','ruim']){await pg.evaluate(m=>{window._modo=m},m);await diz('Nesta cidade, ninguém tem sombra');console.log(m,await pg.evaluate(()=>JSON.stringify(window._u)))}
console.log('ERROS',er);await b.close()})()
