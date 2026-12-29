#!/usr/bin/env python3
"""Converte movimentos livres (glTF e BVH) para o boneco do Estúdio Palito e gera fontes/gestos_dados.js.
Fontes: Quaternius Universal Animation Library 1 e 2 (CC0), KayKit Adventurers (CC0), CMU Motion Capture Database (uso livre).
Uso: python3 gestos.py PASTA_REF   (PASTA_REF/ual/*.glb, PASTA_REF/kaykit/**/Knight.glb, PASTA_REF/cmu/*.bvh)"""
import sys,json,struct,glob,base64,math,os
import numpy as np
REF=sys.argv[1]; AQ=os.path.dirname(os.path.abspath(__file__))
def qmul(a,b):
    ax,ay,az,aw=np.moveaxis(a,-1,0);bx,by,bz,bw=np.moveaxis(b,-1,0)
    return np.stack([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz],-1)
def qinv(a): return a*np.array([-1,-1,-1,1.])
def qrot(q,v):
    v4=np.concatenate([v,np.zeros(v.shape[:-1]+(1,))],-1);return qmul(qmul(q,v4),qinv(q))[...,:3]
def nrm(v): return v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True))
def eixo(ax,g):
    a=np.radians(g)/2;o=np.zeros(np.shape(g)+(4,));o[...,ax]=np.sin(a);o[...,3]=np.cos(a);return o
class Glb:
    def __init__(s,f):
        b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];s.j=json.loads(b[20:20+n]);s.b=b[20+n+8:];s.N=s.j['nodes'];s.pai={c:i for i,x in enumerate(s.N) for c in x.get('children',[])};s.id={x.get('name'):i for i,x in enumerate(s.N)};s.an={a['name']:a for a in s.j['animations']}
    def acc(s,i):
        a=s.j['accessors'][i];v=s.j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);k={'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']]
        assert a['componentType']==5126;return np.frombuffer(s.b,'<f4',a['count']*k,o).reshape(-1,k).astype(float)
    def dur(s,n): return max(s.j['accessors'][x['input']]['max'][0] for x in s.an[n]['samplers'])
    def fk(s,n,ts):
        T=len(ts);tr={};ro={}
        for c in s.an[n]['channels']:
            sm=s.an[n]['samplers'][c['sampler']];p=c['target']['path'];nd=c['target'].get('node')
            if p=='scale' or p=='weights':continue
            x=s.acc(sm['input'])[:,0];y=s.acc(sm['output'])
            if sm.get('interpolation')=='CUBICSPLINE':y=y.reshape(len(x),3,-1)[:,1]
            if p=='rotation':
                y=y.copy()
                for i in range(1,len(y)):
                    if y[i]@y[i-1]<0:y[i]*=-1
            v=np.stack([np.interp(ts,x,y[:,k]) for k in range(y.shape[1])],-1)
            (ro if p=='rotation' else tr)[nd]=nrm(v) if p=='rotation' else v
        W={}
        def g(i):
            if i in W:return W[i]
            nd=s.N[i];t=tr.get(i,np.tile(np.array(nd.get('translation',[0,0,0.])),(T,1)));r=ro.get(i,np.tile(np.array(nd.get('rotation',[0,0,0,1.])),(T,1)))
            sc=np.array(nd.get('scale',[1,1,1.]))
            if i in s.pai:
                P,Q,S=g(s.pai[i]);W[i]=(P+qrot(Q,t*S),qmul(Q,r),S*sc)
            else:W[i]=(t,r,sc)
            return W[i]
        return lambda nome:g(s.id[nome])[:2]
class Bvh:
    def __init__(s,f):
        tk=open(f).read().split();i=0;s.J=[];pil=[];s.id={}
        while tk[i]!='MOTION':
            w=tk[i]
            if w in('ROOT','JOINT'):s.J.append(dict(n=tk[i+1],p=pil[-1] if pil else -1,ch=[]));i+=2;at=len(s.J)-1;s.id[tk[i-1]]=at
            elif w=='End':s.J.append(dict(n='fim'+str(pil[-1]),p=pil[-1],ch=[]));i+=2;at=len(s.J)-1;s.id['fim_'+s.J[pil[-1]]['n']]=at
            elif w=='{':pil.append(at);i+=1
            elif w=='}':pil.pop();i+=1
            elif w=='OFFSET':s.J[at]['o']=np.array(list(map(float,tk[i+1:i+4])));i+=4
            elif w=='CHANNELS':k=int(tk[i+1]);s.J[at]['ch']=tk[i+2:i+2+k];i+=2+k
            else:i+=1
        n=int(tk[i+2]);s.dt=float(tk[i+5]);s.M=np.array(tk[i+6:],float).reshape(n,-1);s.T=n*s.dt
    def fk(s,ts,rest=False):
        k=np.clip((np.array(ts)/s.dt),0,len(s.M)-1);M=np.stack([np.interp(k,np.arange(len(s.M)),(np.unwrap(s.M[:,c],period=360)))for c in range(s.M.shape[1])],-1)
        if rest:M=M*0
        W=[];c=0;T=len(ts)
        for j in s.J:
            t=np.tile(j['o'],(T,1));r=np.tile(np.array([0,0,0,1.]),(T,1))
            for ch in j['ch']:
                if ch.endswith('position'):t[:,'XYZ'.index(ch[0])]+=M[:,c]
                else:r=qmul(r,eixo('XYZ'.index(ch[0]),M[:,c]))
                c+=1
            if j['p']>=0:P,Q=W[j['p']];W.append((P+qrot(Q,t),qmul(Q,r)))
            else:W.append((t,r))
        return lambda n:W[s.id[n]]
UE=dict(hip='pelvis',peito='spine_03',cab='Head',**{a+l:b+x for l,x in(('E','_l'),('D','_r'))for a,b in(('om','upperarm'),('co','lowerarm'),('ma','hand'),('co2','lowerarm'),('qu','thigh'),('jo','calf'),('to','foot'),('de','ball'))})
KK=dict(hip='hips',peito='chest',cab='head',**{a+l:b+x for l,x in(('E','.l'),('D','.r'))for a,b in(('om','upperarm'),('co','lowerarm'),('ma','wrist'),('qu','upperleg'),('jo','lowerleg'),('to','foot'),('de','toes'))})
CM=dict(hip='Hips',peito='Spine1',cab='Head',**{a+l:x+b for l,x in(('E','Left'),('D','Right'))for a,b in(('om','Arm'),('co','ForeArm'),('ma','Hand'),('qu','UpLeg'),('jo','Leg'),('to','Foot'),('de','ToeBase'))})
def base(g,m):
    """rotação que leva a frente do personagem para +x e guarda o repouso"""
    f=sum(g(m['de'+l])[0][0]-g(m['to'+l])[0][0] for l in'ED');f=np.array([f[0],0,f[2]]);f/=np.linalg.norm(f);a=math.atan2(f[2],f[0])  # girar +a em y leva f para +x
    B=eixo(1,np.degrees(a));return B
def quadro(g,rest,m,B,mocap=False):
    T=len(g(m['hip'])[0]);out=[];R=lambda q:qmul(qmul(np.tile(B,(T,1)),q),qinv(np.tile(B,(T,1))))
    qs={k:R(qmul(g(m[k])[1],qinv(np.tile(rest(m[k])[1][0],(T,1)))))for k in('hip','peito','cab','toE','toD')}
    P={k:qrot(np.tile(B,(T,1)),g(m[k])[0])for k in m};P0={k:qrot(B[None],rest(m[k])[0][:1])[0]for k in m}
    perna=np.mean([np.linalg.norm(P0['qu'+l]-P0['jo'+l])+np.linalg.norm(P0['jo'+l]-P0['to'+l])for l in'ED'])
    if mocap:
        # tira o giro médio do corpo para o personagem ficar de frente para a ação
        f=qrot(qs['hip'],np.tile([1.,0,0],(T,1)));a=np.unwrap(np.arctan2(f[:,2],f[:,0]));a=np.median(a);Y=eixo(1,np.degrees(a));Y=np.tile(Y,(T,1));qs={k:qmul(Y,q)for k,q in qs.items()};P={k:qrot(Y,v)for k,v in P.items()}
    d=lambda a,b:nrm(P[b]-P[a])
    raio={'hip':.32,'peito':.42,'cab':.2,'toE':P0['toE'][1]/perna,'toD':P0['toD'][1]/perna,'maE':.12,'maD':.12,'joE':.14,'joD':.14,'deE':P0['deE'][1]/perna,'deD':P0['deD'][1]/perna}
    if mocap:
        ch=np.percentile(np.minimum(P['toE'][:,1],P['toD'][:,1]),10);dy=ch-P0['toE'][1]*1.0;chao=ch/perna-raio['toE']
    else:chao=0
    up=np.min(np.stack([P[k][:,1]/perna-r for k,r in raio.items()]),0)-chao;up=np.where(up<.04,0,up-.04)
    if mocap:up=np.where(up<.1,0,up)
    hx=P['hip'][:,[0,2]]/perna;hx=hx*0 if mocap else hx-P0['hip'][[0,2]]/perna
    # distância por ciclo, medida pelo pé que está apoiado
    pe=np.stack([P['toE'],P['toD']],1);b=np.argmin(pe[:,:,1],1);v=[pe[i+1,b[i],0]-pe[i,b[i],0]for i in range(T-1)if b[i]==b[i+1]];pas=-np.median(v)*(T-1)/perna if v else 0
    S=[qs['hip'],qs['peito'],qs['cab'],qs['toE'],qs['toD'],d('omE','coE'),d('coE','maE'),d('omD','coD'),d('coD','maD'),d('quE','joE'),d('joE','toE'),d('quD','joD'),d('joD','toD'),up[:,None]/4,np.clip(hx/4,-1,1)]
    for i in range(5):
        for t in range(1,T):
            if S[i][t]@S[i][t-1]<0:S[i][t]*=-1
    return np.concatenate(S,1),pas
def suaviza(A,k):
    if k<2:return A
    w=np.hanning(k+2)[1:-1];w/=w.sum();p=k//2;B=np.pad(A,((p,k-1-p),(0,0)),'edge');return np.stack([np.convolve(B[:,c],w,'valid')for c in range(A.shape[1])],-1)
def laco(A,n):
    """emenda o fim no começo"""
    if len(A)<=2*n:return A
    B=A[:-n].copy()
    for i in range(n):
        k=(i+1)/(n+1);k=k*k*(3-2*k);a=A[len(A)-n+i];b=A[i].copy()
        for q in range(5):
            if a[q*4:q*4+4]@b[q*4:q*4+4]<0:a=a.copy();a[q*4:q*4+4]*=-1
        B[i]=a*(1-k)+b*k
    return B
exec(open(os.path.join(AQ,'gestos_lista.py')).read())
G={'1':Glb(REF+'/ual/UAL1_Standard.glb'),'2':Glb(REF+'/ual/UAL2_Standard.glb'),'k':Glb(glob.glob(REF+'/kaykit/**/Knight.glb',recursive=True)[0])}
saida={};buf=b''
for chave,(src,nome,modo,fps,*x) in LISTA.items():
    if src=='c':
        b=Bvh(f'{REF}/cmu/{nome}.bvh');ini,D=(x+[None,None])[:2];D=D or 4
        if ini is None:
            ts=np.arange(1.2,max(1.3,b.T-1.2),.1);g=b.fk(ts);h=g(CM['hip'])[0];mv=sum(np.linalg.norm(np.diff(g(CM[k])[0]-h,axis=0),axis=1)for k in('maE','maD','cab','peito'));n=int(D/.1);c=np.convolve(mv,np.ones(n),'valid')if len(mv)>n else[0];ini=1.2+int(np.argmax(c))*.1
        ex=.5 if modo=='l' else 0;D=min(D+ex,b.T-ini-.05);n=int(D*fps)+1;fi=np.arange(ini,ini+D,1/60);g=b.fk(fi);rest=b.fk([0],True);A,p=quadro(g,rest,CM,base(rest,CM),True);A=suaviza(A,9);A=A[::60//fps] if 60%fps==0 else A[(np.arange(n)*60/fps).astype(int).clip(0,len(A)-1)]
        if modo=='l':A=laco(A,int(ex*fps))
    else:
        g0=G[src];m=KK if src=='k' else UE;T=g0.dur(nome);a,z=(x+[0,T])[:2] if len(x)>1 else(0,T);n=max(2,round((z-a)*fps)+1);ts=np.linspace(a,z,n);rest=g0.fk('T-Pose' if src=='k' else 'A_TPose',[0.]);A,p=quadro(g0.fk(nome,ts),rest,m,base(rest,m))
        if modo in'ld':A=A[:-1]
    for q in range(5):A[:,q*4:q*4+4]=nrm(A[:,q*4:q*4+4])
    b16=(np.clip(A,-1,1)*32767).round().astype('<i2').tobytes();saida[chave]=[len(buf)//94,len(A),fps if src=='c' else round((len(A) if modo in'ld' else len(A)-1)/((z-a)or 1),3),modo,round(abs(p),3)];buf+=b16
js='// GERADO por ferramentas/gestos.py. Movimentos: Quaternius Universal Animation Library 1 e 2 (CC0), KayKit Adventurers (CC0) e CMU Motion Capture Database (uso livre; mocap.cs.cmu.edu, NSF EIA-0196217)\nconst GESTOI='+json.dumps(saida,separators=(',',':'),ensure_ascii=False)+';\nconst GESTOB="'+base64.b64encode(buf).decode()+'";\n'
open(os.path.join(AQ,'../fontes/gestos_dados.js'),'w').write(js);print(len(saida),'gestos',len(js)//1024,'KB');print({k:v[4]for k,v in saida.items()if v[3]=='d'})
