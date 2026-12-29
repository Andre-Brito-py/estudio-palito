const{chromium}=require('/opt/npm-tools/node_modules/playwright');const path=require('path');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1366,height:768}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,500)));
await pg.goto('file://'+path.resolve(__dirname,'../../index.html'));await pg.waitForTimeout(1500);
const diz=async t=>{await pg.fill('#pedido',t);await pg.press('#pedido','Enter');await pg.waitForTimeout(2300);console.log('>>',t,'\n  ',await pg.evaluate(()=>JSON.stringify({cenas:P.cenas.length,d:Math.round(durTotal(P)),acao:P.cenas.map((c,i)=>c.acaoM&&i+':'+c.acaoM).filter(Boolean),avn:[...new Set(AVN)]})),(await pg.evaluate(()=>MSGS.at(-1).t||'')).replace(/\n+/g,' | ').slice(0,260))};
await diz('Um menino foge de um dragão numa história de ação');
console.log(await pg.evaluate(()=>textoHist));
await diz('adicione uma cena de luta');await diz('coloque uma perseguição no deserto');await diz('Uma ninja enfrenta um robô em uma batalha');await diz('Nesta cidade, todo mundo ganha um super poder');await diz('Uma menina procura o gato perdido');
await diz('deixe a menina com cara de apaixonada');await diz('desfazer');
await diz('Crie uma história com falas: um pirata contra um ninja. Personagens falam');await diz('quero uma cena de parkour');
console.log(await pg.evaluate(async()=>{const o=[];for(const k in TACAO){poeCenaAcao(k,null,null,'cidade')}const t=performance.now();for(const f of['misturar','renderAudio','trilha','audioDe','mixa','mixar'])if(typeof globalThis[f]==='function')o.push(f);return JSON.stringify([P.cenas.map(c=>c.acaoM).filter(Boolean),P.personagens.map(p=>p.nome),o])}));
await pg.evaluate(()=>{const m=[...document.querySelectorAll('#menuc button')].find(b=>/ação/.test(b.textContent));$('#mais').click();m.click()});await pg.waitForTimeout(400);await pg.screenshot({path:'/tmp/dlg.png'});
await pg.evaluate(()=>[...dlg.querySelectorAll('button')].find(b=>/assistir/.test(b.textContent)).click());await pg.waitForTimeout(2500);await pg.screenshot({path:'/tmp/tocando.png'});
await pg.evaluate(()=>{parar();trocaModo('simples');aba='cenario';tudo()});await pg.waitForTimeout(1500);await pg.screenshot({path:'/tmp/editor.png'});
console.log('ERROS',er);await b.close()})()
