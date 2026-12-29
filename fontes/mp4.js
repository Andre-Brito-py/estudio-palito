// ===== EXPORTAÇÃO: WebCodecs + gravador de MP4 próprio (nenhuma biblioteca externa) =====
function montaMP4(v,a){const te=new TextEncoder,u32=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255],u16=n=>[n>>8&255,n&255];
 const cx=(t,...ps)=>{const bs=ps.map(p=>p instanceof Uint8Array?p:Uint8Array.from(p)),l=8+bs.reduce((s,b)=>s+b.length,0),r=new Uint8Array(l);r.set(u32(l));r.set(te.encode(t),4);let o=8;for(const b of bs){r.set(b,o);o+=b.length}return r};
 const fb=(t,f,...ps)=>cx(t,u32(f),...ps),MT=[...u32(65536),...u32(0),...u32(0),...u32(0),...u32(65536),...u32(0),...u32(0),...u32(0),...u32(0x40000000)];
 const b8=d=>d instanceof Uint8Array?d:d instanceof ArrayBuffer?new Uint8Array(d):new Uint8Array(d.buffer,d.byteOffset,d.byteLength);
 const tm=d=>d.size??d.length,ts=[{...v,esc:90000,vid:1,id:1}];if(a?.am.length)ts.push({...a,esc:48000,id:2});
 const ord=ts.flatMap((t,k)=>t.am.map((s,i)=>({k,i,t:s.t}))).sort((x,y)=>x.t-y.t||x.k-y.k);let of=0;ts.forEach(t=>t.off=[]);for(const s of ord){ts[s.k].off[s.i]=of;of+=tm(ts[s.k].am[s.i].d)}
 const ftyp=cx('ftyp',te.encode('isom'),u32(512),te.encode('isomiso2avc1mp41'));
 const moov=base=>cx('moov',fb('mvhd',0,u32(0),u32(0),u32(1000),u32(Math.round(v.dur*1000)),u32(65536),u16(256),u16(0),u32(0),u32(0),MT,u32(0),u32(0),u32(0),u32(0),u32(0),u32(0),u32(ts.length+1)),...ts.map(t=>{
  const du=t.am.map((s,i)=>Math.round((t.am[i+1]?.t??s.t+s.du)/1e6*t.esc)-Math.round(s.t/1e6*t.esc)),tot=du.reduce((x,y)=>x+y,0),tt=[];for(const d of du){const u=tt[tt.length-1];if(u&&u[1]===d)u[0]++;else tt.push([1,d])}
  let en;if(t.vid){const ds=b8(t.cfg.description||new Uint8Array),cc=t.cfg.codec.startsWith('avc')?cx('avcC',ds):fb('vpcC',0x01000000,[0,31,0x82,2,2,2,0,0]);en=cx(t.cfg.codec.startsWith('avc')?'avc1':'vp09',[0,0,0,0,0,0],u16(1),new Uint8Array(16),u16(t.w),u16(t.h),u32(0x480000),u32(0x480000),u32(0),u16(1),new Uint8Array(32),u16(24),[255,255],cc)}
  else{const ds=b8(t.cfg.description||new Uint8Array),ae=[0,0,0,0,0,0,...u16(1),...u32(0),...u32(0),...u16(1),...u16(16),...u32(0),...u32(48000*65536)];
   if(t.cfg.codec.startsWith('mp4a')){const n=ds.length;en=cx('mp4a',ae,fb('esds',0,[3,23+n+0,0,2,0,4,15+n,64,21,0,0,0,...u32(128000),...u32(128000),5,n],ds,[6,1,2]))}
   else en=cx('Opus',ae,cx('dOps',[0,1,...u16(312),...u32(48000),0,0,0]))}
  const kf=t.vid?t.am.map((s,i)=>s.k?i+1:0).filter(Boolean):null,U=l=>{const r=new Uint8Array(l.length*4),d=new DataView(r.buffer);l.forEach((n,i)=>d.setUint32(i*4,n));return r};
  return cx('trak',fb('tkhd',3,u32(0),u32(0),u32(t.id),u32(0),u32(Math.round(tot/t.esc*1000)),u32(0),u32(0),u16(0),u16(0),u16(t.vid?0:256),u16(0),MT,u32((t.w||0)*65536),u32((t.h||0)*65536)),
   cx('mdia',fb('mdhd',0,u32(0),u32(0),u32(t.esc),u32(tot),u16(0x55c4),u16(0)),fb('hdlr',0,u32(0),te.encode(t.vid?'vide':'soun'),u32(0),u32(0),u32(0),te.encode('palito\0')),
    cx('minf',t.vid?fb('vmhd',1,u32(0),u32(0)):fb('smhd',0,u32(0)),cx('dinf',fb('dref',0,u32(1),fb('url ',1))),
     cx('stbl',fb('stsd',0,u32(1),en),fb('stts',0,u32(tt.length),U(tt.flat())),...(kf?[fb('stss',0,u32(kf.length),U(kf))]:[]),fb('stsc',0,u32(1),u32(1),u32(1),u32(1)),fb('stsz',0,u32(0),u32(t.am.length),U(t.am.map(s=>tm(s.d)))),fb('stco',0,u32(t.off.length),U(t.off.map(o=>o+base)))))))}));
 const h=ftyp.length+moov(0).length+8;return new Blob([ftyp,moov(h),Uint8Array.from([...u32(of+8),...te.encode('mdat')]),...ord.map(s=>ts[s.k].am[s.i].d)],{type:'video/mp4'})}
async function exportar(p,{alt=720,fps=30,parte=0},prog,ctl){G3.exp=true;try{return await exporta0(p,{alt,fps,parte},prog,ctl)}finally{G3.exp=false}}
async function exporta0(p,{alt,fps,parte},prog,ctl){
 if(!window.VideoEncoder)throw Error('Este navegador não exporta vídeo. Abra o arquivo no Chrome ou no Edge atualizado.');
 const[W,H]=dims(p),k=alt/Math.min(W,H),nP=partesDe(p).at(-1)||1,pcs=(parte?[parte]:Array.from({length:nP},(_,i)=>i+1)).map(n=>chaveParte(p,n,alt,fps)),base=pcs[0].f0,ini=pcs[0].t0,w=Math.round(W*k/2)*2,h=Math.round(H*k/2)*2,dur=pcs[pcs.length-1].t1-ini,total=durTotal(p),br=Math.round(w*h*fps*.13);
 let cfg=null;for(const codec of['avc1.640028','avc1.4d0028','avc1.420028','vp09.00.40.08']){const c={codec,width:w,height:h,bitrate:br,framerate:fps,...(codec[0]==='a'?{avc:{format:'avc'}}:{})};try{if((await VideoEncoder.isConfigSupported(c)).supported){cfg=c;break}}catch{}}
 if(!cfg)throw Error('Seu navegador não tem um codificador de vídeo disponível. Tente o Edge ou atualize o Chrome.');
 let erro=null;const v={am:[],w,h,dur,cfg:{codec:cfg.codec}},pega=(o,c,m)=>{const d=new Uint8Array(c.byteLength);c.copyTo(d);o.am.push({d,t:c.timestamp,du:c.duration||1e6/fps,k:c.type==='key'});if(m?.decoderConfig)o.cfg=m.decoderConfig};
 prog(0,'Misturando o áudio…');const buf=await mixar(p);const a={am:[],cfg:null};
 if(window.AudioEncoder){let ca=null;for(const codec of['mp4a.40.2','opus']){const c={codec,sampleRate:48000,numberOfChannels:1,bitrate:128000};try{if((await AudioEncoder.isConfigSupported(c)).supported){ca=c;break}}catch{}}
  if(ca){a.cfg=ca;const e=new AudioEncoder({output:(c,m)=>pega(a,c,m),error:x=>erro=x});e.configure(ca);const ch=buf.getChannelData(0),d=parte?ch.slice(Math.round(ini*48000),Math.round((ini+dur)*48000)):ch;for(let i=0;i<d.length;i+=4800){const s=d.slice(i,i+4800);const ad=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:s.length,numberOfChannels:1,timestamp:Math.round(i/48000*1e6),data:s});e.encode(ad);ad.close()}await e.flush();e.close()}}
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d',{alpha:false});
 const N=pcs.reduce((x,q)=>x+q.f1-q.f0,0),t0=performance.now();let feitos=0,novos=0,rep=0;
 for(const q of pcs){const M=q.f1-q.f0,ro=nP>1&&!parte?`Parte ${q.n} de ${nP}: `:'';let g0=null;try{g0=await bdGet(q.k)}catch{}
  if(g0&&g0.n===M&&g0.w===w&&g0.h===h){rep++}else{const loc={am:[],cfg:{codec:cfg.codec}},e=new VideoEncoder({output:(c,m)=>pega(loc,c,m),error:x=>erro=x});e.configure(cfg);
   for(let i=0;i<M;i++){if(ctl.cancelado){e.close();return null}if(erro)throw erro;g.setTransform(w/W,0,0,h/H,0,0);quadro(g,p,Math.min((q.f0+i)/fps,total-.001),audios);
    const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});e.encode(f,{keyFrame:i%(fps*2)===0});f.close();novos++;
    while(e.encodeQueueSize>6&&!erro)await new Promise(r=>setTimeout(r,4));
    if(i%5===0){const s=(performance.now()-t0)/1000,rest=(N-feitos-i-1)/novos*s;prog((feitos+i+1)/N,ro+`quadro ${i+1} de ${M}`+(s>3?`, faltam cerca de ${fmtD(Math.ceil(rest))}`:''));await new Promise(r=>setTimeout(r))}}
   await e.flush();e.close();if(erro)throw erro;const desc=loc.cfg.description?Uint8Array.from(new Uint8Array(loc.cfg.description instanceof ArrayBuffer?loc.cfg.description:loc.cfg.description.buffer.slice(loc.cfg.description.byteOffset,loc.cfg.description.byteOffset+loc.cfg.description.byteLength))):null;
   g0={n:M,w,h,codec:loc.cfg.codec||cfg.codec,desc,tam:loc.am.map(s=>s.d.length),k:loc.am.map(s=>s.k?1:0),b:new Blob(loc.am.map(s=>s.d)),q:Date.now()};try{await bdSet(q.k,g0)}catch(x){console.warn('Sem espaço para guardar a parte',x)}}
  if(v.d0!==undefined&&v.d0!==String(g0.desc)){// codificador mudou de configuração: refaz as partes guardadas
   for(const z of pcs)try{await bdSet(z.k,null)}catch{}if(ctl.refez)throw Error('O navegador mudou a forma de gravar o vídeo. Tente exportar de novo.');ctl.refez=1;return exporta0(p,{alt,fps,parte},prog,ctl)}
  v.d0=String(g0.desc);v.cfg={codec:g0.codec,description:g0.desc||undefined};let o=0;g0.tam.forEach((n,i)=>{v.am.push({d:g0.b.slice(o,o+n),t:Math.round((q.f0-base+i)*1e6/fps),du:1e6/fps,k:!!g0.k[i]});o+=n});feitos+=M;prog(feitos/N,ro+'pronta')}
 prog(1,nP>1&&!parte?'Juntando as partes em um só vídeo…':'Montando o arquivo…');return{blob:montaMP4(v,a.cfg?a:null),codec:v.cfg.codec,audio:a.cfg?.codec,seg:(performance.now()-t0)/1000,reusadas:rep,partes:pcs.length}}
async function limpaPedacos(){try{const d=await abreBD();await new Promise(r=>{const o=d.transaction('k','readwrite').objectStore('k').openCursor(IDBKeyRange.bound('mp:','mp:\uffff'));o.onsuccess=()=>{const c=o.result;if(!c)return r();if(!c.value||Date.now()-c.value.q>12096e5)c.delete();c.continue()};o.onerror=()=>r()})}catch{}}
