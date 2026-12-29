// ===== EXPRESSÕES FACIAIS: o mesmo desenho serve para o 2D e para o 3D =====
// b = expressão simples equivalente (animais, monstros e robôs); o = olhos; s = sobrancelhas; m = boca; x = extras; tom = cor do rosto
const EMOX={
 gargalhada:{b:'feliz',o:'arco',s:'alto',m:'risada',x:['riso']},
 animado:{b:'feliz',o:'estrela',s:'alto',m:'risada'},
 apaixonado:{b:'feliz',o:'coracao',m:'sorriso',x:['rubor']},
 encantado:{b:'feliz',o:'agua',s:'alto',m:'O',x:['rubor']},
 convencido:{b:'feliz',o:'meia',s:'um',m:'ladino'},
 determinado:{b:'bravo',o:'firme',s:'raiva',m:'firme'},
 piscadinha:{b:'feliz',o:'pisca1',s:'um',m:'ladino'},
 zoeira:{b:'feliz',o:'pisca1',s:'alto',m:'lingua'},
 aliviado:{b:'feliz',o:'arcobaixo',m:'sorriso',x:['gota']},
 furioso:{b:'bravo',o:'firme',s:'furia',m:'dentes',x:['veia'],tom:['#ff2a1a',.36]},
 maligno:{b:'bravo',o:'malvado',s:'furia',m:'maligno'},
 desconfiado:{b:'neutro',o:'lado',s:'um',m:'reta'},
 confuso:{b:'surpreso',o:'normal',s:'um',m:'onda'},
 entediado:{b:'neutro',o:'meia',s:'reta',m:'reta'},
 medo:{b:'surpreso',o:'medo',s:'triste',m:'tremida',x:['gota']},
 apavorado:{b:'surpreso',o:'choque',s:'triste',m:'Ogrande',x:['sombra'],tom:['#8fb4ff',.34]},
 chocado:{b:'surpreso',o:'choque',s:'alto',m:'Ogrande'},
 chorando:{b:'triste',o:'arcobaixo',s:'triste',m:'grito',x:['lagrima']},
 emocionado:{b:'triste',o:'agua',s:'triste',m:'sorriso',x:['lagrimeta']},
 envergonhado:{b:'triste',o:'lado',s:'triste',m:'onda',x:['rubor','gota']},
 dor:{b:'triste',o:'aperto',s:'triste',m:'dentes'},
 esforço:{b:'bravo',o:'aperto',s:'raiva',m:'dentes',x:['gota'],tom:['#ff5a3a',.2]},
 cansado:{b:'triste',o:'meia',s:'triste',m:'ofega',x:['gota']},
 sonolento:{b:'neutro',o:'meia',s:'reta',m:'O'},
 tonto:{b:'surpreso',o:'espiral',s:'triste',m:'onda'},
 nojo:{b:'triste',o:'aperto',s:'raiva',m:'lingua',tom:['#6fbf3a',.38]},
 faminto:{b:'feliz',o:'estrela',s:'alto',m:'baba'}};
EMOCOES.push(...Object.keys(EMOX));
// ações já conhecidas passam a usar expressões mais fortes
for(const[k,v]of Object.entries({rir:'gargalhada',chorar:'chorando',assustar:'apavorado',bravo:'furioso',comemorar:'animado',pensar:'desconfiado',magia:'determinado',golpear:'determinado',procurar:'desconfiado',comer:'faminto',cair:'dor',frio:'medo',calor:'cansado',levargolpe:'dor',ombros:'confuso',vergonha:'envergonhado',facepalm:'entediado',cintura:'convencido',joia:'piscadinha',beijo:'apaixonado',abracar:'emocionado',surtar:'apavorado',espreguicar:'sonolento',carregar:'esforço',rajada:'esforço',guarda:'determinado',bloquear:'esforço',flexao:'esforço',agachamento:'esforço',escalar:'esforço',escorregar:'chocado',cambalear:'tonto',mancar:'dor',furtivo:'desconfiado',negar:'desconfiado',bracoscruzados:'entediado',correr:'determinado',pegar:'encantado',baterCabeca:'zoeira',silencio:'desconfiado'}))if(ACOES[k])ACOES[k][2]=v;
const misCor=(a,b,k)=>{if(!/^#[0-9a-f]{6}/i.test(a||''))return a;const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const CARAF={L:(c,w,...p)=>['L',c,w,p],E:(c,x,y,a,b,k=0)=>['E',c,x,y,a,b,k]};
function olhoX(o,x,i,k,t){const{L,E}=CARAF,T=TINTA,P=(l)=>l.map(([a,b])=>[x+a*k,-3+b*k]);
 switch(o){
 case'arco':return[L(T,2,...P([[-3,1.4],[-1.6,-1],[0,-1.8],[1.6,-1],[3,1.4]]))];
 case'arcobaixo':return[L(T,2,...P([[-3,-.8],[-1.6,1],[0,1.6],[1.6,1],[3,-.8]]))];
 case'aperto':{const d=i%2?-1:1;return[L(T,2.1,...P([[-2.4*d,-2.4],[2.2*d,0],[-2.4*d,2.4]]))]}
 case'coracao':{const z=(1+.14*S(t*8))*k,q=(a,b)=>[x+a*z,-3+b*z];return[E('#e5204a',...q(-1.7,-1.2),2.2*z,2.2*z),E('#e5204a',...q(1.7,-1.2),2.2*z,2.2*z),L('#e5204a',2.6*z,q(-2.4,.2),q(0,3.4),q(2.4,.2)),E('#e5204a',...q(0,.6),2.1*z,1.9*z),E('#ffffff',...q(-1.6,-1.7),.7,.7)]}
 case'estrela':{const l=[E('#ffffff',x,-3,4*k,4.6*k,1)];for(let j=0;j<5;j++){const a=-1.571+j*1.257+S(t*2)*.1;l.push(L('#ffb300',1.9,[x,-3],[x+Math.cos(a)*3*k,-3+S(a)*3*k]))}l.push(E('#ffb300',x,-3,1.6*k,1.6*k));return l}
 case'espiral':{const p=[];for(let j=0;j<20;j++){const a=j*.62-t*5*(i%2?-1:1);p.push([x+Math.cos(a)*j*.19*k,-3+S(a)*j*.21*k])}return[E('#ffffff',x,-3,3.9*k,4.3*k,1),L(T,1.1,...p)]}
 case'medo':return[E('#ffffff',x,-3.4,3.7*k,4.7*k,1),E(T,x+.6+S(t*31)*.35,-3.2+S(t*27)*.3,1.2*k,1.3*k)];
 case'choque':return[E('#ffffff',x,-3.8,4.1*k,5.4*k,1),E(T,x+.4,-3.6,.95*k,.95*k)];
 case'agua':return[E(T,x,-3,3.3*k,4.4*k),E('#ffffff',x+1.1,-4.9,1.35*k,1.5*k),E('#ffffff',x-1.1,-1.3+S(t*7)*.2,.85*k,.85*k)];
 case'meia':return[E('#ffffff',x,-2.2,3.2*k,2.6*k,1),E(T,x+.8,-1.9,1.6*k,1.7*k),L(T,2.4,[x-3.6*k,-4],[x+3.6*k,-4])];
 case'lado':return[E('#ffffff',x,-3,3.3*k,3.9*k,1),E(T,x-1.7*k,-2.7,1.6*k,1.9*k)];
 case'malvado':return[E('#ffe04a',x,-2.8,3.5*k,2.9*k,1),E('#c01820',x+.6,-2.7,1.5*k,1.9*k),E(T,x+.6,-2.7,.6*k,1.5*k)];
 case'pisca1':return i%2?olhoX('arco',x,i,k,t):olhoX('normal',x,i,k,t);
 case'firme':return[E(T,x,-2.7,1.9*k,2*k),E('#ffffff',x+.7,-3.4,.6,.6)]}
 return[E(T,x,-3,1.9*k,2.6*k),E('#ffffff',x+.6,-4,.65,.7)]}
function caraX(X,ex,k,boca,t,ef,semBoca){const{L,E}=CARAF,T=TINTA,l=[];
 ex.forEach((x,i)=>l.push(...olhoX(X.o,x,i,k,t)));
 const s=X.s;if(s==='raiva')l.push(L(T,2.2,[-2,-10.6],[4.3,-7.2]),L(T,2.2,[7.3,-7.2],[13.2,-10.6]));if(s==='furia')l.push(L(T,3,[-2.6,-11.4],[4.6,-6.8]),L(T,3,[7,-6.8],[13.8,-11.4]));if(s==='triste')l.push(L(T,2,[-2.4,-8],[4,-10.8]),L(T,2,[7.6,-10.8],[13.4,-8]));if(s==='alto')l.push(L(T,1.9,[-2,-10],[1.2,-11.8],[4,-10.6]),L(T,1.9,[7.4,-10.6],[10.2,-11.8],[13,-10]));if(s==='um')l.push(L(T,2.1,[-2,-7.8],[4.2,-7.6]),L(T,2.1,[6.8,-10.4],[10,-12],[13,-10.4]));if(s==='reta')l.push(L(T,1.9,[-1.6,-8.2],[4,-8.2]),L(T,1.9,[7.4,-8.2],[12.8,-8.2]));
 if(!semBoca){if(boca>.06){l.push(E('#6c1722',6,6.4,4+(X.m==='risada'?1:0),1.2+boca*4.2),E('#e07080',6,7.4+boca*2,2.6,.6+boca*1.3))}else{const m=X.m,dt=(p,w)=>{l.push(L(T,w+2.4,...p),L('#ffffff',w,...p))};
  if(m==='risada')l.push(E('#6c1722',6,6,5.6,4+S(t*15)*.5,1),E('#ffffff',6,3.7,4.1,1.1),E('#e8768a',6,8.3,3,1.4));
  if(m==='grito')l.push(E('#6c1722',6,6.8,4.4+S(t*13)*.5,3.8,1),E('#e8768a',6,8.8,2.6,1.2));
  if(m==='sorriso')l.push(L(T,2,[1.8,4.6],[3.6,6.8],[6,7.6],[8.4,6.8],[10.2,4.6]));if(m==='ladino')l.push(L(T,2.1,[2.4,6.6],[6,7.2],[9.2,5.6],[11,3]));if(m==='firme')l.push(L(T,2.4,[2.6,7],[6,6.2],[9.6,7]));if(m==='reta')l.push(L(T,2,[2.6,6.6],[9.4,6.6]));
  if(m==='dentes'){dt([[2.2,6.4],[9.8,6.4]],4.2);for(const x of[3.6,6,8.4])l.push(L(T,.9,[x,4.6],[x,8.2]));l.push(L(T,.8,[1.6,6.4],[10.4,6.4]))}
  if(m==='maligno'){dt([[.6,3.4],[3,6.6],[6,7.8],[9,6.6],[11.6,3]],3.8);for(const[x,y]of[[2,5.2],[4.4,7.2],[7.6,7.2],[10,5]])l.push(L(T,.9,[x-.2,y-1.9],[x+.2,y+1.9]))}
  if(m==='onda')l.push(L(T,2,...[0,1,2,3,4,5,6].map(i=>[2+i*1.35,6.4+(i%2?1.2:-1.2)*(1+.2*S(t*4))])));if(m==='tremida')l.push(L(T,2,...[0,1,2,3,4,5,6].map(i=>[2.4+i*1.2,6.8+S(t*38+i*1.9)*.9])));
  if(m==='O')l.push(E('#6c1722',6,6.6,2,2.5,1));if(m==='Ogrande')l.push(E('#5a1420',6,7.6,4,4.9+S(t*22)*.35,1),E('#e8768a',6,10.4,2.4,1.2));if(m==='ofega')l.push(E('#6c1722',6,6.8,2.8,2+S(t*9)*.9,1));
  if(m==='lingua')l.push(E('#ff6f8a',7,8.6,2.3,3,1),L(T,2,[2,5.4],[4,6.6],[7,6.8],[10.2,5]));if(m==='baba')l.push(L(T,2,[1.6,4.6],[3.6,7],[6,7.8],[8.4,7],[10.4,4.6]),E('#8fd6f5',9.8,8.6+((t*1.4)%1)*4,1.1,1.8))}}
 for(const x of X.x||[]){if(x==='rubor')l.push(E('#ff8592',-2.6,2.4,2.5,1.5),E('#ff8592',12.9,2.4,2.1,1.5));if(x==='gota'){const q=(t*.7)%1;l.push(E('#6fc4f5',-5.4,-9+q*7,1.5*(1-q*.4),2.4*(1-q*.4),.6))}if(x==='veia'){const z=1+.12*S(t*16);for(const[a,b,c,d]of[[-9,-9,-6.6,-9],[-6.6,-9,-6.6,-11.4],[-5.2,-11.4,-5.2,-9],[-5.2,-9,-2.8,-9],[-9,-7.6,-6.6,-7.6],[-6.6,-7.6,-6.6,-5.2]])l.push(L('#d1122a',1.3*z,[a,b],[c,d]))}
  if(x==='sombra')for(let i=0;i<5;i++)l.push(L('#5468a8',1.1,[-1+i*3,-12.6+Math.abs(i-2)*.5],[-1+i*3,-9.8]));if(x==='riso')l.push(E('#6fc4f5',-3,-1+Math.abs(S(t*9)),1.1,1.5),E('#6fc4f5',13.6,-1+Math.abs(S(t*9)),1,1.4));
  if(x==='lagrimeta')l.push(E('#6fc4f5',-1,1.6+S(t*2),1.2,1.9),E('#6fc4f5',12.4,1.6+S(t*2),1.2,1.9));if(x==='lagrima')for(const a of[-.6,12])for(let i=0;i<3;i++){const q=(t*1.5+i/3+a)%1;l.push(E('#5fb8f0',a,-.4+q*13,1.7*(1-q*.4),2.6*(1-q*.4)))}}
 return l}
function caraX2(g,X,ex,k,boca,t,ef,semBoca){g.save();g.lineCap=g.lineJoin='round';for(const o of caraX(X,ex,k,boca,t,ef,semBoca)){if(o[0]==='L'){g.strokeStyle=o[1];g.lineWidth=o[2];g.beginPath();o[3].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}else{g.fillStyle=o[1];g.beginPath();g.ellipse(o[2],o[3],Math.max(.1,o[4]),Math.max(.1,o[5]),0,0,PI2);g.fill();if(o[6]){g.strokeStyle=TINTA;g.lineWidth=1.3*Math.min(1,o[6]);g.stroke()}}}g.restore()}
// no 3D os mesmos traços são projetados na esfera (ou na frente do cubo) da cabeça
function caraX3(R,emo,boca,t,V,o){const X=EMOX[emo],z=R/14,n=({um:1,'três':3,quatro:4})[V.nolhos]||2,ex=n===1?[5.7]:n===3?[0,5.7,11.4]:n===4?[-1,3.4,8,12.4]:[1.7,9.7],k=n===1?1.6:n===4?.75:1.08,dy=((o.el??12)-12)/3.6;let i=0;const pt=(x,y,h)=>{if(o.caixa)return[R*.975+h,-y*z*1.02+(o.dy||0),(x-5.7)*z*1.02];const a=(x-5.7)*5.7*RAD,e=((-y-3)*3.6+12+(o.el??12)-12)*RAD,r=R+h;return[Math.cos(a)*Math.cos(e)*r,S(e)*r,S(a)*Math.cos(e)*r]};
 const l=caraX(o.semOlho?{...X,o:'nada0'}:X,o.semOlho?[]:ex,k,o.semBoca?0:boca,t,null,o.semBoca);brilho3(.45,()=>{for(const q of l){const h=i++*.045*z;if(q[0]==='L'&&q[2]>3.2){for(let j=1;j<q[3].length;j++){const[A,B]=[q[3][j-1],q[3][j]],N=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/(q[2]*.28)));for(let m=j>1?1:0;m<=N;m++)esf(...pt(lerp(A[0],B[0],m/N),lerp(A[1],B[1],m/N),h-.35*z),.75*z,q[2]*.46*z,q[2]*.46*z,q[1])}}else if(q[0]==='L')tubo(q[3].map(p=>pt(p[0],p[1]<-8?-8+(p[1]+8)*.45:p[1],h+.1*z)),q[2]*.42*z,q[1]);else{const f=.75*z,p=pt(q[2],q[3],h-.35*z);if(q[6])esf(...pt(q[2],q[3],h-.6*z),f,(q[5]+.75)*z,(q[4]+.75)*z,TINTA);esf(...p,f,Math.max(.1,q[5]*z),Math.max(.1,q[4]*z),q[1])}}})
 return(az,el,r=R)=>[Math.cos(az*RAD)*Math.cos(el*RAD)*r,S(el*RAD)*r,S(az*RAD)*Math.cos(el*RAD)*r]}
// palavras que pedem uma expressão
const EXPN=[[/apaixon|\bamor\b|te amo|namor/,'apaixonado'],[/gargalh|morr\w+ de rir|\brindo\b/,'gargalhada'],[/furios|odei|raiva|irritad|maldit/,'furioso'],[/nojo|nojent|eca\b|fedid|podre|vomit/,'nojo'],[/\btont[oa]|girando|zonz/,'tonto'],[/vergonha|envergonh|timid/,'envergonhado'],[/pavor|apavorad|aterroriz|socorro/,'apavorado'],[/\bmedo\b|assustad|tremend/,'medo'],[/chocad|impossivel|nao acredit|inacredit|de repente/,'chocado'],[/confus|nao entend|como assim|\bhein\b/,'confuso'],[/desconfi|suspeit|estranho/,'desconfiado'],[/plano maligno|vinganca|maligno|cruel/,'maligno'],[/orgulh|convencid|melhor do mundo|facil demais/,'convencido'],[/\bsono\b|sonolent|cansad|exaust/,'cansado'],[/\bdor\b|doeu|machuc/,'dor'],[/\bfome\b|faminto|delici/,'faminto'],[/tedi|chat[oa]\b|entedi/,'entediado'],[/emocion|obrigad|saudade/,'emocionado'],[/incrivel|maravilh|que lindo|uau\b/,'encantado'],[/ganhei|venci|consegui|viva\b/,'animado'],[/alivi|ufa\b/,'aliviado'],[/coragem|vou conseguir|decidi|determin|nunca vou desist/,'determinado']];
const exprDe=s=>EXPN.find(([r])=>r.test(s))?.[1]||null;
