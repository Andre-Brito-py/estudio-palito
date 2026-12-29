const{chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1366,height:768}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,500)));pg.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|swiftshader|ERR_/i.test(m.text())&&er.push(m.text().slice(0,300)));
await pg.goto('file:///home/claude/estudio-palito.html');await pg.waitForTimeout(1200);
const manda=async t=>{await pg.fill('#pedido',t);await pg.press('#pedido','Enter');await pg.waitForTimeout(1500);await pg.evaluate(()=>parar());console.log('> '+t+'\n   '+await pg.evaluate(()=>MSGS.at(-1).t.replace(/\n/g,' | ')+' cenas '+P.cenas.length+' d3 '+!!P.d3+' '+P.personagens.map(p=>p.nome+(p.bicho||p.especie)+'/'+p.corCabelo)))};
await manda('Crie um vídeo 3D de futebol entre um cachorro e um gato');await pg.screenshot({path:'/tmp/q1.png'});
await manda('Maria entra. Maria: Oi! Pedro entra e acena.');
await manda('cabelo rosa na Maria');await manda('coloque uma explosão');await manda('Pedro chegou e abraçou Maria');await manda('remova a fogueira');await manda('troque o cenário para a floresta à noite');await manda('deixe em 3D');await pg.screenshot({path:'/tmp/q2.png'});
await manda('uma história de natal');await manda('Um dragão gigante ataca o castelo e um ninja luta com ele');await manda('deixe vertical');await pg.screenshot({path:'/tmp/q3.png'});
await pg.click('.dim [data-d="3"]');await pg.waitForTimeout(500);await pg.evaluate(()=>trocaModo('simples'));await pg.waitForTimeout(700);await pg.screenshot({path:'/tmp/q4.png'});await pg.evaluate(()=>trocaModo('completo'));await pg.waitForTimeout(500);await pg.screenshot({path:'/tmp/q5.png'});
await pg.evaluate(()=>trocaModo('chat'));await pg.setViewportSize({width:390,height:844});await pg.waitForTimeout(500);await pg.screenshot({path:'/tmp/q6.png'});
console.log('ERROS',[...new Set(er)]);await b.close()})()
