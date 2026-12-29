// ===== MOVIMENTO GRAVADO: gestos feitos por animadores e atores, aplicados a qualquer boneco =====
// pose completa P (47 números): giro do quadril, peito, cabeça, pé E, pé D (quatérnios); direção de braço, antebraço, coxa e canela de cada lado; altura; deslocamento
const GD=(()=>{const s=atob(GESTOB),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Int16Array(u.buffer)})(),NP3=47,UP3=184;
const nrmP=P=>{for(let i=0;i<5;i++){const j=i*4,l=Math.hypot(P[j],P[j+1],P[j+2],P[j+3])||1;for(let k=0;k<4;k++)P[j+k]/=l}for(let j=20;j<44;j+=3){const l=Math.hypot(P[j],P[j+1],P[j+2])||1;P[j]/=l;P[j+1]/=l;P[j+2]/=l}return P};
// soma b em a com peso k (interpolação normalizada)
function junP(a,b,k){if(k<=0)return a;if(k>=1)return b;const o=new Float32Array(NP3);for(let i=0;i<5;i++){const j=i*4,s=a[j]*b[j]+a[j+1]*b[j+1]+a[j+2]*b[j+2]+a[j+3]*b[j+3]<0?-1:1;for(let q=0;q<4;q++)o[j+q]=a[j+q]*(1-k)+b[j+q]*k*s}for(let j=20;j<NP3;j++)o[j]=a[j]*(1-k)+b[j]*k;return nrmP(o)}
const quadG=(g,f)=>{const o=new Float32Array(NP3),b=(g[0]+f)*NP3;for(let i=0;i<NP3;i++)o[i]=GD[b+i]/32767;return o};
const PICO={};// quadro do golpe: mão ou pé mais à frente
const picoG=k=>PICO[k]??=(()=>{const g=GESTOI[k];let m=-9,q=0;for(let f=0;f<g[1];f++){const P=quadG(g,f),v=Math.max(P[20]+P[23],P[26]+P[29],/chuta/.test(k)?Math.max(P[32]+P[35],P[38]+P[41])+1:-9);if(v>m){m=v;q=f}}return q/(g[1]-1||1)})();
// p: andamento 0..1; s: segundos; d: distância andada; gp: momento do golpe na ação; az: variação por personagem
function gestoP(k,p,s,d,gp,az=0){const g=GESTOI[k],n=g[1],L=n/g[2];let f;if(g[3]==='l')f=((s+az*L)*g[2])%n;else if(g[3]==='d')f=((d/(46*g[4])+az)*n)%n;else{const dur=p>0&&s>0?s/p:L;if(gp){const q=picoG(k);f=(p<gp?p/gp*q:q+(p-gp)/(1-gp)*(1-q))*(n-1)}else{const v=lim(L/dur,.7,1.9),sob=Math.max(0,L-dur*v)*.5;f=Math.min(n-1,(sob+s*v)*g[2]);if(p>=1&&g[3]==='s')f=n-1}}
 if(f<0)f+=n;const a=Math.floor(f),laco=g[3]==='l'||g[3]==='d',b=laco?(a+1)%n:Math.min(n-1,a+1);return junP(quadG(g,Math.min(a,n-1)),quadG(g,b),f-a)}
// pose antiga (ângulos de perfil) convertida para a pose completa
const qz=a=>[0,0,S(a*RAD/2),Math.cos(a*RAD/2)];
function planoP(ps){const P=new Float32Array(NP3),L=ps.lean,q=(j,a)=>P.set(qz(a),j),v=(j,a,z)=>P.set([S(a*RAD),-Math.cos(a*RAD),z],j);q(0,0);q(4,-L);q(8,-L-ps.cab);q(12,ps.pE+ps.cE);q(16,ps.pD+ps.cD);v(20,ps.bE,-.16);v(23,ps.bE+ps.aE,.08);v(26,ps.bD,.16);v(29,ps.bD+ps.aD,-.08);v(32,ps.pE,-.03);v(35,ps.pE+ps.cE,0);v(38,ps.pD,.03);v(41,ps.pD+ps.cD,0);P[44]=ps.up/UP3;return nrmP(P)}
// e o caminho inverso, para o desenho em 2D
const COSV=.82,SENV=.57;
function perfilP(P){const a=j=>Math.atan2(P[j]*COSV+P[j+2]*SENV,-P[j+1])*180/Math.PI,c=j=>{const[x,y,z,w]=[P[j],P[j+1],P[j+2],P[j+3]];return Math.atan2((2*(x*y-z*w))*COSV+2*(y*z+x*w)*SENV,1-2*(x*x+z*z))*180/Math.PI},d=v=>((v+180)%360+360)%360-180,L=c(4),o={lean:L,cab:d(c(8)-L),bE:a(20),bD:a(26),pE:a(32),pD:a(38),up:P[44]*UP3,rot:0};o.aE=d(a(23)-o.bE);o.aD=d(a(29)-o.bD);o.cE=d(a(35)-o.pE);o.cD=d(a(41)-o.pD);return o}
// ação → gesto. Lista = variações (cada personagem usa a sua). O que não está aqui continua com a pose calculada.
const GEST={parado:'ocioso',andar:['anda','andaformal','anda'],entrar:['anda','andaformal'],sair:['anda','andaformal'],correr:['corre','correleve','corre'],furtivo:'furtivo',zumbi:'zumbi',nadar:'nada',empurrar:'empurra',empurrarpeca:'empurra',arrancada:'dispara',ziguezague:'dispara',
 pular:'pula',saltolongo:'saltao',dancar:['danca','danca','danca2'],comemorar:['festeja','alegria','festeja'],socar:['cruzado','jab','soco'],gancho:'gancho',chutar:'chuta',cair:['cai','caitras'],sentar:'sentachao',dormir:'deita',rir:['ri','ri2'],chorar:'chora',assustar:0,bravo:['discute','briga'],reverencia:'reverencia',comer:'come',telefonar:'telefone',golpear:'espadada',cortegiratorio:'giraarma',magia:'feitico',carregar:'conjura',desviar:'esquivatras',esquivar:['esquivatras','esquivalado'],espreguicar:'espreguica',alongar:'espreguica',frio:'frio',levantar:'levanta',levargolpe:['golpepeito','golpecabeca'],concordar:'concorda',joia:'concorda',negar:'nega',ombros:'dadeombros',bracoscruzados:'cruzabracos',surtar:'chateado',bloquear:'bloqueia',atirar:'atira',pegar:'pega',pegarpeca:'pega',guardar:'usa',arremessar:'arremessa',beber:'bebe',escrever:'escreve',varrer:'varre',regar:'rega',consertar:'conserta',martelar:'conserta',cavar:'planta',abrirpeca:'abrebau',chutarpeca:'chuta',rolar:'rola',escalar:0,arremessado:'arremessado',agachar:'agachado',telecinese:'canaliza',dirigir:0,chamar:'grita',vitoria:'festeja'};
const azG=n=>[...String(n||'x')].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const gestoDe=(nome,quem)=>{const g=GEST[nome];return!g?null:Array.isArray(g)?g[azG(quem)%g.length]:g};
// jeito de ficar parado conforme a emoção, e de falar conforme o clima da conversa
const OCIO={triste:['ocioso',20,7],chorando:['ocioso',24,9],cansado:['ocioso',16,12],vergonha:['ocioso',18,4],envergonhado:['ocioso',18,4],determinado:['ocioso',-3,3],medo:['medo',0,0],apavorado:['medo',0,0]};
// inclina peito e cabeça (graus)
const curvaP=(P,cab,pt)=>{const o=P.slice(),g=(j,a)=>{const s=S(-a*RAD/2),c=Math.cos(a*RAD/2),[x,y,z,w]=[P[j],P[j+1],P[j+2],P[j+3]];o[j]=c*x-s*y;o[j+1]=c*y+s*x;o[j+2]=c*z+s*w;o[j+3]=c*w-s*z};g(4,pt);g(8,cab+pt);return o};
// a cabeça destes bonecos é grande: ao se curvar, ela continua mostrando o rosto
const rostoP=P=>{const f=vq(P,8,[1,0,0]),h=Math.hypot(f[0],f[2]);if(h<.12)return P;const uy=vq(P,4,[0,1,0])[1],w=lim((uy-.35)/.35,0,1),a=Math.atan2(f[1],h)/RAD;if(a>-12||w<=0)return P;const da=(-12-a)*.62*w*RAD/2,ax=[f[2]/h,0,-f[0]/h],s=-S(da),c=Math.cos(da),bx=ax[0]*s,bz=ax[2]*s,[x,y,z,q]=[P[8],P[9],P[10],P[11]],o=P.slice();o[8]=c*x+bx*q-bz*y;o[9]=c*y+bz*x-bx*z;o[10]=c*z+bz*q+bx*y;o[11]=c*q-bx*x-bz*z;return o};
const FALAR={bravo:['discute','briga'],furioso:['briga','discute'],triste:['explica'],chorando:['chora']},FALA0=['fala','explica','fala','ensina','explica2'];
const suaveG=k=>{k=lim(k,0,1);return k*k*k*(k*(k*6-15)+10)};
function poseDe(nome,p,s,d,quem,sg){let k=gestoDe(nome,quem);if(sg&&p>=1&&k==='sentachao')k='sentadochao';if(!k)return planoP(pose(nome,p,s,d));return gestoP(k,p,s,d,GOLPES[nome],(azG(quem)%97)/97*(GESTOI[k][3]==='l'?1:0))}
// junta tudo: base (parado ou última pose), ação atual, emenda com a ação vizinha e gestos de fala
function montaP(c,nome,t,i,st,fala,emo,dd){const e=st.cur,u=st.ult,sg=u&&ACOES[u.acao]?.[3],ev=c.eventos,mv=q=>MOVE[q.acao]?jeito(q):q.acao;const oc=()=>{const k=OCIO[emo];return k?curvaP(gestoP(k[0],0,t,0,0,(azG(nome)%97)/97),k[1],k[2]):poseDe('parado',0,t+i,0,nome)};
 let B=sg?poseDe(u.acao,1,t,0,nome,1):oc(),P=B;
 if(e){const l=t-e.t,at=ATQG.has(e.acao),ein=Math.min(at?.1:.26,e.dur/3),eout=Math.min(.32,e.dur/3),hold=ACOES[e.acao]?.[3];const ant=u&&!sg&&e.t-fimEv(u)<.14?poseDe(mv(u),1,u.dur,dd(u,fimEv(u)-.001),nome):B,seg=ev.some(q=>q!==e&&q.quem===nome&&q.acao!=='falar'&&ACOES[q.acao]&&q.t>=fimEv(e)-.05&&q.t-fimEv(e)<.14);
  const A=poseDe(mv(e),l/e.dur,l,st.dist*dd.k,nome);P=junP(ant,A,suaveG(l/ein));if(!hold&&!seg)P=junP(P,B,suaveG(1-(e.dur-l)/eout))}
 else if(fala){const l=t-fala.t,L=FALAR[fala.emocao||(fala.balao==='grito'?'bravo':emo)]||FALA0,k=sg&&u.acao==='sentar'?'sentadofala':L[(azG(nome)+Math.floor(fala.t))%L.length];const F=gestoP(k,0,l,0,0,(azG(nome+fala.t)%89)/89);if(sg&&u.acao!=='sentar')for(const j of[0,1,2,3,12,13,14,15,16,17,18,19,32,33,34,35,36,37,38,39,40,41,42,43,44])F[j]=B[j];P=junP(B,F,suaveG(Math.min(l/.3,(fala.dur-l)/.35)))}
 return rostoP(P)}
const ATQG=new Set(['socar','chutar','gancho','golpear','levargolpe','esquivar','desviar','arremessado','cortegiratorio','voadora','giratorio','rasteira','combo','chutetornado','chutemortal','assustar']);
// articulações em 3D a partir da pose
const vq=(P,j,v)=>{const[x,y,z,w]=[P[j],P[j+1],P[j+2],P[j+3]],[a,b,c]=v,tx=2*(y*c-z*b),ty=2*(z*a-x*c),tz=2*(x*b-y*a);return[a+w*tx+y*tz-z*ty,b+w*ty+z*tx-x*tz,c+w*tz+x*ty-y*tx]};
const mq=(P,j,o=[0,0,0])=>{const a=vq(P,j,[1,0,0]),b=vq(P,j,[0,1,0]),c=vq(P,j,[0,0,1]);return m4(a[0],a[1],a[2],0,b[0],b[1],b[2],0,c[0],c[1],c[2],0,o[0],o[1],o[2],1)};
const mais3=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dP=(P,j)=>[P[j],P[j+1],P[j+2]];
// matriz de um segmento sem torcer a caixa: usa o lado do corpo como referência
const membM=(a,b,ref,f=1)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||.001,y=d.map(q=>q/l);let x=[y[1]*ref[2]-y[2]*ref[1],y[2]*ref[0]-y[0]*ref[2],y[0]*ref[1]-y[1]*ref[0]],n=Math.hypot(...x);if(n<.25){const r=[ref[1],ref[2],ref[0]];x=[y[1]*r[2]-y[2]*r[1],y[2]*r[0]-y[0]*r[2],y[0]*r[1]-y[1]*r[0]];n=Math.hypot(...x)||1}x=x.map(q=>q/n);const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];return m4(x[0]*f,x[1]*f,x[2]*f,0,y[0]*l,y[1]*l,y[2]*l,0,z[0]*f,z[1]*f,z[2]*f,0,a[0],a[1],a[2],1)};
// medidas M: ta (altura do ombro), tc (pescoço), pc (pescoço ao centro da cabeça), bc (braço), pn (perna), oS/oH (largura), HR (cabeça), pal
function juntas3(P,M){const h=[0,0,0],o={};const lado=(s,b,p,f)=>{const om=vq(P,4,[0,M.ta,s*M.oS]),co=mais3(om,dP(P,b),M.bc),ma=mais3(co,dP(P,b+3),M.bc),qu=vq(P,0,[0,0,s*M.oH]),jo=mais3(qu,dP(P,p),M.pn),to=mais3(jo,dP(P,p+3),M.pn);return{om,co,ma,qu,jo,to,pe:mq(P,f,to)}};
 o.E=lado(-1,20,32,12);o.D=lado(1,26,38,16);o.pesc=vq(P,4,[0,M.tc,0]);const cm=vq(P,8,[0,1,0]);o.cb=mais3(o.pesc,cm,M.pc);o.peito=mq(P,4);o.quadril=mq(P,0);o.cabeca=mq(P,8,o.cb);o.ladoP=vq(P,4,[0,0,1]);o.ladoQ=vq(P,0,[0,0,1]);
 const ys=[-7,o.cb[1]-M.HR*(M.cx?1.02:1)+1,o.E.ma[1]-4,o.D.ma[1]-4,o.E.jo[1]-5,o.D.jo[1]-5];for(const[l,j]of[['E',12],['D',16]])for(const x of[-5,10])ys.push(o[l].to[1]+vq(P,j,[x,-(M.pal?4:5),0])[1]);for(const x of[-8,8])for(const y of[2,M.ta+4])ys.push(vq(P,4,[x,y,0])[1]);
 o.alt=-Math.min(...ys)+P[44]*UP3;o.dx=P[45]*UP3;o.dz=P[46]*UP3*.5;return o}
