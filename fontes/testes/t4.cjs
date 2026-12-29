const{chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const pg=await b.newPage({viewport:{width:1366,height:768}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,400)));
await pg.goto('file:///home/claude/estudio-palito.html');await pg.waitForFunction('window.__pronto',null,{timeout:8000});
await pg.evaluate(()=>irPara(10.8));await pg.screenshot({path:'/tmp/a1.png'});
const lixo=async q=>{const t=await pg.evaluate(()=>document.body.innerText);if(/undefined|\bfalse\b|NaN|\[object/.test(t))console.log('LIXO',q)};
await pg.getByRole('tab',{name:'Bonecos'}).click();await pg.getByRole('button',{name:'Editar visual'}).first().click();await pg.waitForTimeout(400);await lixo('ed');await pg.getByTitle('Pirata').click();await pg.getByRole('button',{name:'Asas',exact:true}).click();await pg.screenshot({path:'/tmp/a2.png'});await pg.getByRole('button',{name:'Pronto'}).click();console.log('mudou',await pg.evaluate(()=>[P.personagens[0].chapeu,P.personagens[0].costas]));await pg.click('#desf');console.log('desfez',await pg.evaluate(()=>P.personagens[0].chapeu));
await pg.getByRole('tab',{name:'Cenário'}).click();await pg.getByText('Trocar por um cenário pronto').click();await pg.locator('#dir select').first().selectOption('cena');await lixo('cen');await pg.screenshot({path:'/tmp/a3.png'});
await pg.getByRole('button',{name:'Laser',exact:true}).click();await lixo('ef');await pg.screenshot({path:'/tmp/a4.png'});
for(const s of['.cl.e','.cl'])for(let i=0;i<2;i++){await pg.locator(s).nth(i).click();await lixo(s+i)}
// continuar
await pg.getByRole('tab',{name:'História'}).click();await pg.locator('#painel textarea').fill('Cena: castelo\nO rei entra e grita: Quem comeu meu pastel?\nLeo corre até o rei e abraça.\nRaio em Leo.');await pg.getByRole('button',{name:'Acrescentar ao fim'}).click();console.log('cont',await pg.evaluate(()=>[P.cenas.length,P.personagens.map(p=>p.nome),P.cenas[2].eventos.map(e=>e.quem+':'+(e.tipo||e.acao)+(e.alvo?'>'+e.alvo:'')),avisosR]));
// exemplo do pedido de IA precisa ser válido
console.log('pedido',await pg.evaluate(()=>{const t=pedidoIA('x','16:9',3,{resumo:resumoProj(),nomes:['Leo']});const l=t.split('\n').find(x=>x.startsWith('{"titulo"'));const r=montar(JSON.parse(l));window.PIA=r.proj;return[t.length,r.avisos,r.proj.cenas[0].eventos.map(e=>`${e.quem}:${e.tipo||e.plano||e.acao}@${e.t.toFixed(1)}+${e.dur.toFixed(1)}`)]}));
// projeto antigo
console.log('v1',await pg.evaluate(()=>JSON.stringify(migra({nome:'João',cor:'#2b7de0',acessorio:'boné',voz:'normal'}))));
const cust=await pg.evaluate(()=>{const c=document.createElement('canvas');c.width=1280;c.height=720;const g=c.getContext('2d',{willReadFrequently:false});return[P,PIA].map(p=>{const t=performance.now();const d=durTotal(p);for(let i=0;i<120;i++)quadro(g,p,i*d/120,{},null);g.getImageData(0,0,1,1);return((performance.now()-t)/120).toFixed(1)+'ms'})});console.log('por quadro',cust);
await pg.evaluate(()=>exemplo());const r=await pg.evaluate(async()=>{const r=await exportar(P,{alt:720,fps:30},()=>{},{});return{seg:r.seg,dur:durTotal(P),d:b64(new Uint8Array(await r.blob.arrayBuffer()))}});fs.writeFileSync('/tmp/o.mp4',Buffer.from(r.d,'base64'));delete r.d;console.log(r);
await pg.setViewportSize({width:390,height:800});await pg.screenshot({path:'/tmp/a5.png'});console.log('ERROS',er);await b.close()})()
