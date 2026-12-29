// clicar em Tocar: espera real, com e sem preparo adiantado, e mudança no meio
const{chromium}=require('/opt/npm-tools/node_modules/playwright');const path=require('path');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:1300,height:800}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,500)));
await pg.goto('file://'+path.resolve(__dirname,'../../index.html'));await pg.waitForTimeout(1500);
const clica=()=>pg.evaluate(async()=>{const t0=performance.now(),v=[];$('#play').click();while(!/Pausar/.test($('#play').textContent)&&performance.now()-t0<60000){const x=$('#play').textContent;if(v.at(-1)!==x)v.push(x);await new Promise(r=>setTimeout(r,15))}const r=((performance.now()-t0)/1000).toFixed(2)+'s '+v.slice(0,5).join(' ');await new Promise(r=>setTimeout(r,400));return r+' tocando:'+!!tocando+' T='+T.toFixed(2)});
await pg.evaluate(()=>{P.d3=false;criaEnredo(lePedido('Uma menina procura o gato perdido, 3 minutos'));P.d3=false;mudou()});
console.log('clique imediato',await clica());await pg.evaluate(()=>parar());
await pg.evaluate(()=>{P.cenas[0].dur=(P.cenas[0].dur||4)+1;mudou()});await pg.waitForFunction(()=>!sujo&&!mixP&&buf,null,{timeout:90000});console.log('depois de esperar',await clica());await pg.evaluate(()=>parar());
await pg.evaluate(()=>{mudou();mixPronto()});await pg.waitForTimeout(200);await pg.evaluate(()=>{P.cenas.pop();mudou()});console.log('mudou no meio',await clica(),await pg.evaluate(()=>Math.abs(buf.duration-durTotal(P))<.05&&!sujo));
console.log('ERROS',er);await b.close()})()
