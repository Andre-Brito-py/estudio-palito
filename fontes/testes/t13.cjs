const{chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1366,height:768}});const er=[];pg.on('pageerror',e=>er.push(e.stack.slice(0,500)));pg.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|swiftshader|ERR_/i.test(m.text())&&er.push(m.text().slice(0,300)));
await pg.goto('file:///home/claude/estudio-palito.html');await pg.waitForTimeout(900);
const manda=async t=>{await pg.fill('#pedido',t);await pg.press('#pedido','Enter');await pg.waitForTimeout(1300);await pg.evaluate(()=>parar());const r=await pg.evaluate(()=>{const m=MSGS.at(-1);return m.t.replace(/\n/g,' | ')+'  ['+(m.s||[]).map(s=>s.r||s).join(' ; ')+']  cenas:'+P.cenas.map(c=>(c.parte||1)+':'+(nomeLugar(c.origem||{})||'?')).join(',')+' el:'+P.personagens.map(p=>p.nome)});console.log('\n> '+t+'\n  '+r)};
await manda('Um dragão gigante ataca o castelo e um ninja luta com ele');
await manda('continue a história');await pg.screenshot({path:'/tmp/p1.png'});
await pg.click('.chp button >> nth=0');await pg.waitForTimeout(1500);await pg.evaluate(()=>parar());await pg.screenshot({path:'/tmp/p2.png'});
console.log(await pg.evaluate(()=>MSGS.at(-1).t));
await manda('eles fogem para a floresta e encontram um urso');
await manda('coloque óculos escuros no '+await pg.evaluate(()=>P.personagens[0].nome));
await manda('de repente aparece uma aranha gigante e ele desmaia');
console.log('ANTES',await pg.evaluate(()=>JSON.stringify(leFim().q)));
await manda('ele acorda e grita: Onde estou?');
console.log('PRIM',await pg.evaluate(()=>{const c=P.cenas[limP(totPartes()).a];return JSON.stringify([c.transicao,c.pos,c.eventos.filter(e=>!e.auto).slice(0,8).map(e=>[e.quem,e.acao,e.t.toFixed(2),e.texto])])}));
await manda('encerrar a história');await pg.screenshot({path:'/tmp/p3.png'});
await manda('Desfazer');
// continuidade: último quadro da parte 1 x primeiro da 2
console.log(await pg.evaluate(()=>partesDe(P).join()+' dur '+durTotal(P).toFixed(1)));
// stress: 40 histórias de 5 partes
console.log('STRESS',await pg.evaluate(()=>{let perto=0,n=0,e=[],av=new Set,sem=0;for(let k=0;k<60;k++){const op=criaDe(SUG[k%SUG.length]);ultPedido=op;const a=historiaDe({...op});aplicaTexto(a.texto,a.titulo,a.musica,op);for(let i=0;i<5;i++){try{const l=proximas(),o=l[i===4?l.length-1:Math.floor(Math.random()*(l.length-1))];if(/undefined|\{/.test(o.r+o.x))e.push(o.r+o.x);{const q=lerTexto(o.x,P.personagens.map(p=>p.nome));q.av.forEach(z=>av.add(z))}const r=continuar('',o);{const c=P.cenas[limP(totPartes()).a],ps=naCena(P,c).filter(p=>!c.eventos.some(e=>e.quem===p.nome&&e.acao==='entrar')).map(p=>c.pos[p.nome]).sort((a,b)=>a-b);for(let z=1;z<ps.length;z++)if(ps[z]-ps[z-1]<8)perto++}avisosR.forEach(x=>av.add(x));if(limP(totPartes()).t1-limP(totPartes()).t0<5)sem++;n++}catch(x){e.push(x.message)}}}return JSON.stringify({perto,n,sem,e:e.slice(0,5),av:[...av].slice(0,14)})}));
console.log('ERROS',[...new Set(er)]);await b.close()})()
