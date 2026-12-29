const{chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs'),http=require('http');
(async()=>{const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('/home/claude/estudio-palito.html'))}).listen(8123);const dir='/tmp/perfil2';fs.rmSync(dir,{recursive:true,force:true});const U='http://localhost:8123/';
const abre=async()=>{const c=await chromium.launchPersistentContext(dir,{executablePath:'/usr/bin/google-chrome',viewport:{width:1366,height:768},args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=c.pages()[0];p.on('pageerror',e=>console.log('ERRO',e.stack));p.on('console',m=>m.type()==='warning'&&!/GPU stall|swiftsh/i.test(m.text())&&console.log('AVISO',m.text()));await p.goto(U);await p.waitForTimeout(1800);return[c,p]};
const est=p=>p.evaluate(async()=>JSON.stringify({conv:CONV.map(c=>c.t),aberta:P.titulo,vozes:evNarr().filter(e=>audios[e.audio]).length,pal:!!Object.values(audios)[0]?.pal,modelo:await vozBaixada(),bt:document.querySelector('#bmem')?.textContent}));
let[c,p]=await abre();
await p.evaluate(async()=>{for(const u of[ORTS[0]+'ort.min.js',ORTS[0]+'ort-wasm-simd.wasm',PW+'.js',PW+'.wasm',PW+'.data',urlVoz('faber')[0]+'.json',urlVoz('faber')[0]])await bdSet(u,new Blob([new Uint8Array(u.endsWith('.onnx')?63e6:1e5)]))});
const cria=async t=>{await p.evaluate(t=>{novaConv();envia(t)},t);await p.waitForTimeout(1800);await p.evaluate(()=>{dlg.open&&dlg.close();evNarr().slice(0,5).forEach(e=>poeNarr(e,{data:new Float32Array(22050).map((_,i)=>Math.sin(i/9)*.5),rate:22050,pal:[[0,1]]}));mudou()});await p.waitForTimeout(1600)};
await cria('Nesta cidade, um monstro faz um desafio na praça');await cria('Nesta cidade, todo mundo ganha um poder');
console.log('1 criou  ',await est(p));
await p.evaluate(async()=>{const r=await navigator.storage.getDirectory();await usaPasta(await r.getDirectoryHandle('teste',{create:true}))});
console.log('2 pasta  ',await p.evaluate(async()=>{const l=[];for(const n of['conversas','vozes'])for await(const[k,f]of(await pastaH.getDirectoryHandle(n)).entries())l.push(n+':'+(await f.getFile()).size);return l.join(' ')}),await est(p));
await p.evaluate(()=>dlgMem());await p.waitForTimeout(400);await p.screenshot({path:'/tmp/mem1.png'});await p.evaluate(()=>dlg.close());
// navegador apaga tudo; a pasta devolve
await p.evaluate(async()=>{for(const k of await chavesBD())await bdDel(k)});await p.goto('about:blank');await p.goto(U);await p.waitForTimeout(1500);console.log('3 apagado',await est(p));
console.log('4 volta  ',JSON.stringify(await p.evaluate(async()=>{const r=await navigator.storage.getDirectory();return usaPasta(await r.getDirectoryHandle('teste'))})),await p.evaluate(async()=>{await abreConv(CONV[0].id)}),await est(p));
// apagar some da pasta e não ressuscita
await p.evaluate(async()=>{await apagaConv(CONV[1].id);await new Promise(r=>setTimeout(r,3500))});await c.close();[c,p]=await abre();console.log('5 apagou e reabriu',await est(p),await p.evaluate(()=>pastaOk));
// cópia em arquivo
const d=p.waitForEvent('download');await p.evaluate(()=>copiaTudo());const dl=await d;await dl.saveAs('/tmp/copia.json');console.log('6 cópia',dl.suggestedFilename(),fs.statSync('/tmp/copia.json').size);
console.log('7 restaura',await p.evaluate(async t=>{for(const k of await chavesBD())await bdDel(k);CONV=[];const n=await restauraTudo(new File([t],'x.json'));await abreConv(CONV[0].id);return n},fs.readFileSync('/tmp/copia.json','utf8')),await est(p));
// duas abas
const q=await c.newPage();await q.goto(U);await q.waitForTimeout(1200);await q.evaluate(()=>{novaConv();envia('Uma comédia com um pinguim')});await q.waitForTimeout(2500);await p.evaluate(()=>{P.titulo='Mudei';mudou()});await p.waitForTimeout(1500);console.log('8 duas abas',await p.evaluate(async()=>(await bdGet('conv')).map(c=>c.t).join(' / ')));
// fechar logo depois de mexer
await p.evaluate(()=>{P.titulo='Última mudança';mudou()});await q.close();await p.close({runBeforeUnload:true});await new Promise(r=>setTimeout(r,60));await c.close().catch(()=>{});[c,p]=await abre();console.log('9 fechou rápido',await p.evaluate(()=>P.titulo),await p.evaluate(async()=>(await bdGet('conv')).map(c=>c.t).join(' / ')));
await c.close();srv.close()})()
