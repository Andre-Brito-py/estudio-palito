// ===== BIBLIOTECA DE EFEITOS SONOROS (sintetizados, sem arquivos) =====
const SONS={trovao:['Trovão',2.2],vento:['Vento',2.5],ondas:['Ondas',3],passaros:['Pássaros',2],grilos:['Grilos',2],gotas:['Gotas',2],latido:['Latido',.7],miado:['Miado',.9],galo:['Galo',1.5],rugido:['Rugido',1.4],
porta:['Porta rangendo',1.1],toctoc:['Toc toc',.7],campainha:['Campainha',1.2],telefone:['Telefone',1.6],relogio:['Tique-taque',2],digitar:['Digitação',1.4],foto:['Foto',.4],vidro:['Vidro quebrando',.9],passos:['Passos',1.6],sino:['Sino',2.4],violino:['Violino',2],
motor:['Motor',2],buzina:['Buzina',.8],freada:['Freada',1],sirene:['Sirene',2.4],alarme:['Alarme',1.6],aviao:['Avião',2.6],
tadum:['Ba dum tss',.9],triste:['Trombone triste',2.2],suspense:['Tan tan TAN',1.9],rufar:['Rufar de tambor',1.8],vitoria:['Vitória',1.4],plateia:['Aplausos',2.4],grilosilencio:['Silêncio constrangedor',2],boing:['Boing',.6],pop:['Pop',.15],assobio:['Queda assobiada',1.2],
whoosh:['Whoosh',.45],ding:['Acerto',.8],erro:['Erro',.7],moeda:['Moeda',.5],nivel:['Subir de nível',.9],notificacao:['Notificação',.6],clique:['Clique',.08],coracao:['Coração batendo',2],grave:['Impacto grave',1.6],subida:['Tensão subindo',2.2],misterio:['Mistério',2.4],brilho:['Brilho mágico',1.2]};
const GSOM={Natureza:'trovao vento ondas passaros grilos gotas latido miado galo rugido'.split(' '),Casa:'porta toctoc campainha telefone relogio digitar foto vidro passos sino violino'.split(' '),Rua:'motor buzina freada sirene alarme aviao'.split(' '),'Comédia':'tadum triste suspense rufar vitoria plateia grilosilencio boing pop assobio'.split(' '),'Vídeo':'whoosh ding erro moeda nivel notificacao clique coracao grave subida misterio brilho'.split(' ')};
const somDe=v=>{const a=sa(v).replace(/[.!]/g,'');if(!a)return null;return Object.keys(SONS).find(k=>k===a||sa(SONS[k][0])===a)||Object.keys(SONS).find(k=>a.length>3&&(sa(SONS[k][0]).includes(a)||a.includes(k)))||({miau:'miado',espirro:'pop',soco:'grave',descida:'assobio',aplauso:'plateia',palmas:'plateia',cachorro:'latido',gato:'miado',carro:'motor',mar:'ondas',impacto:'grave',magia:'brilho',tambor:'rufar',batida:'toctoc',queda:'assobio',policia:'sirene'})[a.split(' ')[0]]||null};
function ferramentas(o,ge){const nb=o.createBuffer(1,48000,o.sampleRate);nb.copyToChannel(semente,0);const G=d=>{const g=o.createGain();g.gain.value=0;g.connect(d);return g};
 return{nb,tom(t,f1,f2,d,v,tp='sine',dest=ge){const s=o.createOscillator(),g=G(dest);s.type=tp;s.frequency.setValueAtTime(f1,t);if(f2!==f1)s.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.008,d/3));g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g);s.start(t);s.stop(t+d+.02)},
 rui(t,d,v,f,tp='lowpass',dest=ge){const s=o.createBufferSource(),q=o.createBiquadFilter(),g=G(dest);s.buffer=nb;s.loop=true;q.type=tp;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q);q.connect(g);s.start(t,(t*.37)%.9);s.stop(t+d+.02)},
 // tom sustentado com vibrato e ruído com volume em onda
 sus(t,f1,f2,d,v,tp='sine',vib=0,vf=6,corte=0,dest=ge){const s=o.createOscillator(),g=G(dest);s.type=tp;s.frequency.setValueAtTime(f1,t);s.frequency.linearRampToValueAtTime(f2,t+d);if(vib){const l=o.createOscillator(),lg=o.createGain();l.frequency.value=vf;lg.gain.value=vib;l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+d)}const a=Math.min(.06,d/4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+d-a);g.gain.linearRampToValueAtTime(0,t+d);if(corte){const q=o.createBiquadFilter();q.type='lowpass';q.frequency.value=corte;s.connect(q);q.connect(g)}else s.connect(g);s.start(t);s.stop(t+d+.02)},
 ar(t,d,v,f1,f2,tp='bandpass',Q=.7,dest=ge){const s=o.createBufferSource(),q=o.createBiquadFilter(),g=G(dest);s.buffer=nb;s.loop=true;q.type=tp;q.Q.value=Q;q.frequency.setValueAtTime(f1,t);q.frequency.linearRampToValueAtTime(f2,t+d*.5);q.frequency.linearRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);s.connect(q);q.connect(g);s.start(t,(t*.71)%.9);s.stop(t+d+.02)}}}
function tocaEfeito(k,t,D,z,{tom,rui,sus,ar}){const n=(q,f)=>{for(let i=0;i<q;i++)f(i)};
 switch(k){
 case'trovao':rui(t,.14,1.6*z,4800,'highpass');rui(t+.06,1.9,2.4*z,260);tom(t+.05,80,30,1.1,1.3*z);rui(t+.7,1.3,1.3*z,180);break;
 case'vento':ar(t,D,1.5*z,350,900);ar(t+D*.2,D*.7,.7*z,900,1700,'bandpass',4);break;
 case'ondas':n(Math.max(1,Math.round(D/3)),i=>ar(t+i*3,Math.min(3,D),1.5*z,380,1400,'lowpass'));break;
 case'passaros':for(let q=0;q<D-.2;q+=.32)if(azar(q*41+t)>.3)n(3,i=>tom(t+q+i*.075,2500+azar(q*7+i)*1700,3300+azar(q*3+i)*1400,.07,.28*z));break;
 case'grilos':for(let q=0;q<D-.2;q+=.5)n(4,i=>tom(t+q+i*.045,4300,4400,.035,.24*z,'triangle'));break;
 case'grilosilencio':ar(t,D,.25*z,300,500);n(2,j=>n(5,i=>tom(t+.4+j*.8+i*.05,4300,4400,.035,.3*z,'triangle')));break;
 case'gotas':for(let q=0;q<D-.1;q+=.43)tom(t+q+azar(q*9)*.2,1500+azar(q*5)*700,650,.13,.4*z);break;
 case'latido':n(2,i=>{sus(t+i*.32,430,210,.17,.7*z,'sawtooth',0,0,1500);rui(t+i*.32,.12,.6*z,1300,'bandpass')});break;
 case'miado':sus(t,520,900,.34,.4*z,'sawtooth',14,7,1900);sus(t+.31,900,430,.5,.4*z,'sawtooth',18,7,1700);break;
 case'galo':[[620,760,.2],[760,720,.16],[980,1050,.3],[1050,560,.7]].reduce((a,[x,y,d])=>{sus(t+a,x,y,d,.42*z,'sawtooth',26,17,2600);return a+d},0);break;
 case'rugido':sus(t,130,70,D*.95,.9*z,'sawtooth',24,27,700);ar(t,D,1.4*z,240,520,'lowpass');break;
 case'porta':n(15,i=>tom(t+i*.068+azar(i)*.02,230+i*17+azar(i*3)*60,200+i*15,.06,.4*z,'sawtooth'));break;
 case'toctoc':n(3,i=>{tom(t+i*.19,210,100,.09,1.1*z);rui(t+i*.19,.05,.9*z,700)});break;
 case'campainha':[[0,1318],[.42,1046]].forEach(([q,f])=>{tom(t+q,f,f,.75,.6*z);tom(t+q,f*2,f*2,.5,.2*z)});break;
 case'telefone':n(2,j=>n(14,i=>tom(t+j*.85+i*.038,i%2?1180:1420,i%2?1180:1420,.04,.38*z,'square')));break;
 case'relogio':for(let q=0,i=0;q<D;q+=.5,i++)rui(t+q,.03,1.1*z,i%2?2100:3200,'bandpass');break;
 case'digitar':for(let q=0;q<D;q+=.07+azar(q*77)*.09){rui(t+q,.022,.9*z,2300+azar(q*31)*1800,'bandpass');tom(t+q,240,150,.02,.22*z)}break;
 case'foto':rui(t,.035,1.4*z,3600,'bandpass');rui(t+.11,.06,1.1*z,2400,'bandpass');break;
 case'vidro':rui(t,.14,1.4*z,5200,'highpass');n(16,i=>{const f=2400+azar(i)*4200;tom(t+.02+azar(i+5)*.5,f,f*.98,.14,.22*z,'triangle')});break;
 case'passos':for(let q=0,i=0;q<D;q+=.4,i++){tom(t+q,i%2?125:145,62,.07,.8*z);rui(t+q,.05,.6*z,520)}break;
 case'violino':[659,784,740,988].forEach((f,i)=>{const u=t+i*D/4.6,d=i===3?D*.36:D/4.4;for(let k=0;k<4;k++)tom(u,f*(k+1)*(1+(k%2?.003:-.003)),f*(k+1),d,(.2/(k+1))*z)});break;
 case'sino':[1,2,2.76,5.4].forEach((m,i)=>tom(t,440*m,440*m,D/(1+i*.6),(.55-i*.12)*z));break;
 case'motor':sus(t,58,118,D,.6*z,'sawtooth',5,21,480);ar(t,D,.8*z,170,330,'lowpass');break;
 case'buzina':[0,.36].forEach((q,i)=>[415,523].forEach(f=>sus(t+q,f,f,i?.42:.24,.28*z,'square',0,0,1900)));break;
 case'freada':sus(t,1250,860,D*.85,.34*z,'sawtooth',45,31,2900);ar(t,D*.9,.8*z,1700,1300);break;
 case'sirene':for(let q=0;q<D-.1;q+=1.2){const m=Math.min(.6,(D-q)/2);sus(t+q,620,1250,m,.3*z,'triangle');sus(t+q+m,1250,620,m,.3*z,'triangle')}break;
 case'alarme':for(let q=0;q<D-.1;q+=.32)sus(t+q,980,980,.17,.3*z,'square',0,0,2500);break;
 case'aviao':ar(t,D,2*z,260,780,'lowpass');sus(t,190,112,D,.16*z,'sawtooth',3,9,600);break;
 case'tadum':[[0,190],[.16,140]].forEach(([q,f])=>{tom(t+q,f,f*.6,.16,1.1*z);rui(t+q,.05,.6*z,900)});rui(t+.38,.5,1*z,6800,'highpass');break;
 case'triste':[[0,311],[.42,294],[.84,277]].forEach(([q,f])=>sus(t+q,f,f*.99,.36,.42*z,'sawtooth',6,6,1150));sus(t+1.26,262,232,.92,.46*z,'sawtooth',17,5.4,1050);break;
 case'suspense':[[0,.3,196],[.38,.3,196],[.78,1.05,147]].forEach(([q,d,f])=>[1,1.5,2,2.4].forEach(m=>sus(t+q,f*m,f*m,d,.2*z,'sawtooth',3,6,1700)));break;
 case'rufar':for(let q=0;q<D-.12;q+=.042)rui(t+q,.045,(.3+q/D*.8)*z,2100,'bandpass');rui(t+D-.12,.45,1.1*z,6200,'highpass');tom(t+D-.12,125,48,.25,1.1*z);break;
 case'vitoria':[[0,523,.12],[.14,523,.12],[.28,523,.12],[.42,659,.24],[.68,784,.66]].forEach(([q,f,d])=>[1,1.26].forEach(m=>sus(t+q,f*m,f*m,d,.24*z,'square',0,0,2400)));break;
 case'plateia':for(let q=0;q<D;q+=.017)rui(t+q+azar(q*99)*.02,.032,(.2+.5*S(Math.min(1,q/D)*Math.PI))*z,1300+azar(q*51)*1500,'bandpass');break;
 case'boing':n(7,i=>sus(t+i*.075,190+i%2*150-i*6,330-i%2*130-i*6,.08,(.6-i*.075)*z,'triangle'));break;
 case'pop':tom(t,380,1250,.075,.9*z);break;
 case'assobio':sus(t,1900,320,D*.86,.34*z,'sine',16,8);rui(t+D*.88,.2,1.3*z,340);break;
 case'whoosh':ar(t,D,1.7*z,500,3300);break;
 case'ding':tom(t,1318,1318,.26,.42*z);tom(t+.11,1760,1760,.6,.45*z);break;
 case'erro':sus(t,196,196,.2,.4*z,'square',0,0,1200);sus(t+.26,147,147,.36,.44*z,'square',0,0,1100);break;
 case'moeda':tom(t,988,988,.08,.36*z,'square');tom(t+.075,1319,1319,.38,.36*z,'square');break;
 case'nivel':[523,659,784,1046,1318].forEach((f,i)=>tom(t+i*.09,f,f,.28,.32*z,'square'));break;
 case'notificacao':tom(t,880,880,.16,.42*z);tom(t+.13,1174,1174,.4,.42*z);break;
 case'clique':rui(t,.022,1.4*z,3100,'bandpass');break;
 case'coracao':for(let q=0;q<D-.3;q+=.86){tom(t+q,74,42,.14,1.5*z);tom(t+q+.21,64,38,.16,1.1*z)}break;
 case'grave':tom(t,92,24,D,1.9*z);rui(t,.4,1.3*z,330);sus(t,46,40,D*.9,.5*z,'sawtooth',0,0,190);break;
 case'subida':sus(t,110,880,D,.32*z,'sawtooth',7,8,2300);ar(t,D*1.6,.8*z,400,4200);break;
 case'misterio':[220,277,330,415].forEach((f,i)=>sus(t+i*.22,f,f,D-i*.22,.15*z,'triangle',3,4.5));break;
 case'brilho':n(12,i=>{const f=1500*1.12**i;tom(t+i*.058,f,f,.42,.17*z,'triangle')});break}}
const AMBS=['auto','nenhum','floresta','noite','praia','cidade','vento','caverna','submarino','nave','plateia'];
function ambDe(c){const n=c.cenario,a=c.ambiente||'auto';if(a!=='auto')return a==='nenhum'?null:a;const N=['noite','aurora'].includes(n.ceu),f=n.fundo;if(f==='parede'||f==='castelo'||f==='biblioteca'||f==='prateleiras'||n.imagem)return null;if(f==='submarino'||f==='caverna'||f==='nave'||f==='plateia')return f;if(f==='mar'||f==='cachoeiras')return'praia';if(f==='estádio'||f==='circo')return'plateia';if(f==='selva'||f==='pântano'||f==='oriental')return'floresta';if(['estação','cidade futurista','vagão','fábrica'].includes(f))return'cidade';if(['geleiras','marte','nuvens','cânion','cidade destruída'].includes(f))return'vento';if(f==='cidade')return'cidade';if(['espaco','vermelho'].includes(n.ceu)||['neve','areia'].includes(n.chao)||f==='dunas')return'vento';if(N)return'noite';if(['floresta','colinas','montanhas','ruínas'].includes(f)||n.chao==='grama')return'floresta';return null}
function poeAmbiente(k,t,d,F,dest){const{tom,sus,ar}=F,passo=(p,f)=>{for(let q=0;q<d-.1;q+=p)f(t+q,q)};
 if(k==='floresta'){passo(4,(u,q)=>ar(u,Math.min(4.6,d-q),.1,380,620,'bandpass',.7,dest));passo(1.1,(u,q)=>{if(azar(q*17+t)>.45)for(let i=0;i<3;i++)if(q+i*.08<d-.1)tom(u+i*.08,2400+azar(q+i)*1900,3100+azar(q*2+i)*1500,.07,.05,'sine',dest)})}
 if(k==='noite')passo(.62,(u,q)=>{for(let i=0;i<3;i++)if(q+i*.05<d-.1)tom(u+i*.05,4200+(Math.floor(q/.62)%2)*260,4300,.035,.035,'triangle',dest)});
 if(k==='praia')passo(3.4,(u,q)=>ar(u,Math.min(4.2,d-q),.34,340,1250,'lowpass',.7,dest));
 if(k==='cidade'){passo(3,(u,q)=>ar(u,Math.min(3.8,d-q),.24,170,320,'lowpass',.7,dest));passo(5.3,(u,q)=>{if(q>1&&d-q>.5)sus(u,420,415,.24,.02,'square',0,0,1100,dest)})}
 if(k==='vento')passo(3,(u,q)=>ar(u,Math.min(4.2,d-q),.28,280,760,'bandpass',1.2,dest));
 if(k==='caverna'){passo(4,(u,q)=>ar(u,Math.min(5,d-q),.14,110,190,'lowpass',.7,dest));passo(1.7,(u,q)=>{if(d-q>.8)for(let i=0;i<3;i++)tom(u+azar(q)*.4+i*.17,1450,680,.13,.09/(i*1.6+1),'sine',dest)})}
 if(k==='submarino'){passo(4,(u,q)=>ar(u,Math.min(5,d-q),.4,150,270,'lowpass',.7,dest));passo(1.3,(u,q)=>{if(d-q>.7)for(let i=0;i<4;i++)tom(u+i*.09,280+azar(q+i)*260,720+azar(q+i)*320,.09,.07,'sine',dest)})}
 if(k==='nave'){sus(t,62,62,d,.13,'sawtooth',0,0,170,dest);passo(2.6,u=>tom(u,1420,1420,.07,.03,'sine',dest))}
 if(k==='plateia')passo(3,(u,q)=>ar(u,Math.min(4,d-q),.13,480,820,'bandpass',.6,dest))}
async function ouveSom(ev){const c=ac();await c.resume();let b;if(ev.audio&&audios[ev.audio])return ouvir(ev.audio);const D=ev.dur||SONS[ev.tipo][1],o=new OfflineAudioContext(1,Math.ceil((D+.8)*48000),48000),g=o.createGain();g.gain.value=.55;g.connect(o.destination);tocaEfeito(ev.tipo,.02,D,ev.vol??1,ferramentas(o,g));b=await o.startRendering();const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start()}
