const{chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const dir='/tmp/perfil';fs.rmSync(dir,{recursive:true,force:true});const abre=async f=>{const c=await chromium.launchPersistentContext(dir,{executablePath:'/usr/bin/google-chrome',viewport:{width:1366,height:768},args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=c.pages()[0]||await c.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+f);await p.waitForTimeout(1800);return[c,p]};
const est=p=>p.evaluate(async()=>JSON.stringify({conversas:CONV.map(c=>c.t),aberta:P.titulo,msgs:MSGS.length,vozes:evNarr().filter(e=>audios[e.audio]).length,modelo:await vozBaixada(),modo,vazio:document.body.classList.contains('vazio'),persist:await navigator.storage?.persisted?.(),dir:typeof showDirectoryPicker,seg:isSecureContext}));
let[c,p]=await abre('/home/claude/estudio-palito.html');
await p.evaluate(async()=>{await bdSet(urlVoz('faber')[0],new Blob([new Uint8Array(63e6)]))});
await p.evaluate(()=>envia('Nesta cidade, um monstro faz um desafio na praça'));await p.waitForTimeout(2000);
await p.evaluate(()=>{dlg.open&&dlg.close();evNarr().forEach(e=>poeNarr(e,{data:new Float32Array(22050),rate:22050}));mudou()});await p.waitForTimeout(2500);console.log('antes ',await est(p));await c.close();
[c,p]=await abre('/home/claude/estudio-palito.html');console.log('depois',await est(p));await c.close();
fs.mkdirSync('/tmp/outra',{recursive:true});fs.copyFileSync('/home/claude/estudio-palito.html','/tmp/outra/estudio-palito (1).html');[c,p]=await abre('/tmp/outra/estudio-palito (1).html');console.log('outro arquivo',await est(p));await c.close()})()
