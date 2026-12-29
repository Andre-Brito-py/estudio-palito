const{chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1366,height:768}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,500)));
await pg.goto('file:///home/claude/estudio-palito.html');await pg.waitForTimeout(1200);
const diz=async t=>{await pg.fill('#pedido',t);await pg.press('#pedido','Enter');await pg.waitForTimeout(2500);console.log('>>',t,'\n',await pg.evaluate(()=>MSGS.at(-1).t.slice(0,420)+' || '+P.cenas.length+' '+P.personagens.slice(0,3).map(p=>p.nome+':'+(p.bicho||p.especie)+':'+p.detalhe+':'+p.mao)))};
await diz('Um dragão gigante ataca o castelo e um ninja luta com ele');await pg.screenshot({path:'/tmp/ui.png'});
await diz('O que acontece se ele encontra uma caverna? continue a história');
console.log(await pg.evaluate(()=>{const e=document.querySelector('#bfmt');return e?e.outerHTML.slice(0,300):'sem fmt'}));
await pg.evaluate(()=>{PREF.fmt='falas';salvaPref()});await diz('Crie uma história de um gato com um violino e uma menina na praia');
console.log(await pg.evaluate(()=>textoHist.slice(0,700)));
await pg.click('#bia');await pg.waitForTimeout(600);await pg.screenshot({path:'/tmp/ui2.png'});
console.log('ERROS',er);await b.close()})()
