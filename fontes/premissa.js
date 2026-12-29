// ===== PREMISSA: entende o mundo que a pessoa descreveu e faz a história nascer dele =====
const ACENTO={heroi:'herói',mascara:'máscara',mascaras:'máscaras',chapeu:'chapéu',chapeus:'chapéus',oculos:'óculos',relogio:'relógio',relogios:'relógios',numero:'número',numeros:'números',animal:'animal',ninguem:'ninguém',proibido:'proibido',crianca:'criança',criancas:'crianças',voce:'você',estatua:'estátua',memoria:'memória',memorias:'memórias',musica:'música',nao:'não',passaro:'pássaro',dragao:'dragão',coracao:'coração',espirito:'espírito',codigo:'código',magica:'mágica',magico:'mágico'};
const LUGM='cidade|mundo|vila|escola|reino|planeta|lugar|pa[ií]s|ilha|aldeia|bairro|rua|cidadezinha|vilarejo|sociedade|universo';
const FEMX=w=>{const s=sa(w).split(' ')[0];return/(a|as|ade|ao|cao|agem|chave|flor|luz|cor|voz)$/.test(s)&&!/(mapa|problema|cinema|planeta|dia|poema|fantasma|coracao|aviao|balao|violao|cao|botao|dragao)$/.test(s)};
const PLX=w=>{const[a,...r]=w.split(' ');return[/s$/.test(a)?a:/(r|z)$/.test(a)?a+'es':/m$/.test(a)?a.slice(0,-1)+'ns':/ão$/.test(a)?a.slice(0,-2)+'ões':/l$/.test(a)?a.slice(0,-1)+'is':a+'s',...r].join(' ')};
const NUMX={5:'cinco',6:'seis',7:'sete',8:'oito',9:'nove',10:'dez',11:'onze',12:'doze',13:'treze',14:'catorze',15:'quinze',16:'dezesseis',18:'dezoito'};
// lê "numa cidade onde…", "um mundo em que…", "nesta vila…" e também "todo mundo ganha…" sem lugar
function lePremissa(txt){let s=' '+txt.replace(/[“”"]/g,'').replace(/\s+/g,' ').trim()+' ';s=s.replace(/ (\S+) \1(?= )/gi,' $1').replace(/[a-zà-ÿ]+/gi,w=>ACENTO[w.toLowerCase()]||w);
 const L=new RegExp(`\\b(?:n?um|n?uma|n?est[ae]|n?ess[ae]|em uma?|n[oa]|d[oa]|o|a)\\s+(${LUGM})\\b[\\s,.…:]*(?:(?:chamad[oa]|de nome)\\s+\\S+[\\s,]*)?(?:(?:onde|em que|na qual|no qual|que|aonde)\\b[\\s,]*)?`,'i'),m=s.match(L);
 let onde='cidade',r=null;const nuc=/(?<![a-zà-ÿ])(todo mundo|todos|todas as pessoas|cada (pessoa|morador|um|crian[cç]a)|as pessoas|toda pessoa|toda crian[cç]a|quem|ningu[eé]m|[eé] proibido|n[aã]o (se )?pode|toda (noite|manh[aã]|semana)|todo dia|os moradores|as crian[cç]as|a gente|voc[eê]|(?:[eé] |foi )?(?:invadid|atacad)[ao]s?|tudo [eé]|feit[ao]s? de)(?![a-zà-ÿ])/i;
 if(m){r=s.slice(m.index+m[0].length).trim();onde=m[1].toLowerCase();if(!nuc.test(r)&&!/^(as|os|o|a)\s+\S+\s+\S+/i.test(r)){const a=s.slice(0,m.index).match(nuc);r=a?s.slice(a.index,m.index).replace(/\s+(?:em|n)$/i,'').trim()+' '+r:null}else{const k=r.search(nuc);if(k>0&&k<40&&/^(um dia|sempre|de repente|hoje|ent[aã]o)/i.test(r))r=r.slice(k)}}
 else{const k=s.match(/\b(todo mundo|todas as pessoas|cada pessoa|as pessoas|toda crian[cç]a)\s+(ganh|receb|nasc|t[eê]m|usa|carreg|vir|perd|esquec|acord|fic|some)/i);if(k)r=s.slice(k.index).trim()}
 if(!r||r.length<8)return null;if(/^sociedade|universo/.test(onde))onde='mundo';if(/^cidadezinha|vilarejo/.test(onde))onde='vila';
 // primeira oração é a regra; o resto são acontecimentos pedidos
 const pt=r.split(/[.!?;\n]+\s*|,?\s+(?=(?:mas|por[eé]m|s[oó] que|at[eé] que|e um dia|um dia|ent[aã]o|e ent[aã]o|a[ií]|certo dia|no entanto)\b)/i).map(x=>x.trim().replace(/^[,\s]+|[,\s]+$/g,'')).filter(Boolean);let R=pt.shift()||'';
 while(pt.length&&/^(cada|el[ae]s?|ess[ae]s?|est[ae]s?)\b/i.test(pt[0])&&/^(todo|cada|as pess|toda)/i.test(R))R+=', e '+pt.shift();
 R=R.replace(/,?\s*(e )?(quero|gostaria|fa[cç]a|com final|final (feliz|triste)|(em |no |com )?(estilo (roblox|blocos?|palito|minecraft|cartum|massinha|fofinho|quadrinhos?|gibi|anime|pixar|3d)|visual de roblox)|em (estilo|blocos|3d)|de \d+ minutos?).*$/i,'').trim();
 const o={onde,R:R[0]?R[0].toLowerCase()+R.slice(1):'',mais:pt};
 const iv=R.match(/^(?:(?:feit[ao]|tudo [eé] feito) de ([a-zà-ÿ ]+?))?[, ]*(?:que )?(?:[eé] |foi )?(?:invadid[ao]|atacad[ao]) por\s+(?:um |uma |uns |umas )?([a-zà-ÿ ]+)$/i);if(iv)o.iv={de:iv[1]?.trim(),um:/ por\s+uma? /i.test(R),v:iv[2].trim().toLowerCase()};else{const fd=R.match(/^(?:feit[ao]|tudo [eé] feito) de ([a-zà-ÿ ]+)$/i);if(fd)o.R=R='tudo é feito de '+fd[1].trim()}
 const g=R.match(/^(?:.*?\b)?(todo mundo|todos(?: os \S+)?|todas as pessoas|cada (?:pessoa|morador|um|crian[cç]a)|as pessoas|toda (?:pessoa|crian[cç]a)|as crian[cç]as|os moradores|a gente|voc[eê])\b.*?\b(ganha(?:m|va)?|recebe[m]?|nasce[m]?(?: com)?|t[eê]m|usa[m]?|carrega[m]?|encontra[m]?|acha[m]?|compra[m]?|possu[ie][m]?|veste[m]?)\s+(?:(um|uma|uns|umas|seu|sua|o seu|a sua|dois|duas)\s+)?(.+)$/i);
 if(g){let[, ,vb,ar,x]=g;x=x.trim();const poder=/\b(super ?-?poder\w*|poder(es)?|habilidade|\bdom\b|magi[ac]|super ?for[cç]a)\b/i.test(sa(x)),corte=x.search(/[,]|\s+(?=(?:que|e|el[ae]s?|aos?|quando|no|na|em|com|para|pra|ao|por|diferente|m[aá]gic[oa]|ao nascer|de presente|especia(?:l|is))\b)/i);let nome=(corte>0?x.slice(0,corte):x).trim().toLowerCase(),resto=corte>0?x.slice(corte):'';if(/^d[eo]? /.test(resto.trim()))resto='';
  const id=x.match(/\b(?:aos?|completar?|faz(?:er)?|com)\s+(\d+|cinco|seis|sete|oito|nove|dez|onze|doze|treze|quatorze|catorze|quinze|dezesseis|dezoito)\s+anos/i);let Y=null;const y=resto.match(/(?:\bque\b|\bel[ae]s?\b|,\s*(?:e )?(?=(?:d[aá]|faz|mostra|diz|conta|permite)))\s*(?:el[ae]s?\s+)?(?:te |lhe |nos |a[s]? |o[s]? )?([a-zà-ÿ]+(?: .*)?)$/i);if(y&&!poder){Y=y[1].trim().replace(/^d[aã]o\b/i,'dá').toLowerCase();if(!/^(d[aá]|faz|mostra|diz|conta|permite|deixa|muda|brilha|fala|toca|realiza|abre|[a-z]+[aei]\b)/i.test(Y))Y=null;else Y=Y.replace(/^(fazem|dizem|trazem|d[aã]o|v[eê]em)\b/,z=>({fazem:'faz',dizem:'diz',trazem:'traz','dão':'dá',dao:'dá','vêem':'vê',veem:'vê'})[z]||z).replace(/^([a-zà-ÿ]+[ae])m\b/,'$1')}
  const soP=/^(super|poder|habilidade|dom\b|magia)/.test(sa(nome)),fonte=R.match(/\b(?:toca\w*|encosta\w*|tocando|encostando|atrav[eé]s de|por meio de|vind\w* de|dentro de|com|de)\s+(?:em\s+)?(?:n?um|n?uma)\s+([a-zà-ÿ]+)/i);
  o.t={x:soP?(fonte&&!/^(super|poder)/.test(sa(fonte[1]))?fonte[1].toLowerCase():'medalha'):nome,so:soP,poder:poder||soP||/magic/.test(sa(x))||pt.some(z=>/poder|amaldic|magi/.test(sa(z))),art:!!ar,usa:/^usa/i.test(vb),Y,nasce:/^nasc/i.test(vb),tem:/^(t|usa|carr|poss|ves)/i.test(vb),id:id?(NUMX[id[1]]||id[1].toLowerCase()):null};if(o.t.x.split(' ').length>4)o.t.x=o.t.x.split(' ').slice(0,3).join(' ')}
 const k=sa(o.R);if(!o.t&&!/\b(quem|ninguem|proibid\w*|invadid\w*|atacad\w*|feit\w*|nao pode|nao podem|tod[oa]s?|cada|sempre|nunca|quando|pessoas|as|os)\b/.test(k))return null;
 return o}
// ---- o objeto da premissa, visível em quem usa ----
const CORM=['vermelha','azul','verde','dourada','roxa'];
function usaX(x,N,i=0){const s=sa(x).split(' ')[0];if(/^mascara/.test(s))return`=${N} rosto máscara ${i<0?'branca':CORM[i%5]}`;if(/^asas?$/.test(s))return`=${N} costas asas`;if(/^medalh|^colar|^amuleto|^pingente/.test(s))return`=${N} detalhe medalha`;if(/^luva/.test(s))return`=${N} detalhe luva`;if(/^capa/.test(s))return`=${N} costas capa`;if(/^oculos/.test(s))return`=${N} rosto óculos`;const c=OP.chapeu.find(k=>k!=='nenhum'&&sa(k)===s);if(c)return`=${N} chapeu ${c}`;const m=OP.mao.find(k=>k!=='nenhum'&&sa(k)===s);if(m)return`=${N} mao ${m}`;if(/^numero/.test(s))return`^${N} ?`;return''}
const pecaX=x=>{const s=sa(x).split(' ')[0];if(/^(mascara|asa|medalha|luva|capa|oculos|numero|chapeu)/.test(s))return'';const p=pecaDe(s);return p?'+'+(p==='cristalgigante'?'cristal':NP(p)):''};
function palX(t){const x=t.x,s=sa(x).split(' ')[0],pl=/s$/.test(s)&&!/^(oculos|onibus|lapis|tenis|virus)$/.test(s),f=FEMX(x),q=(a,b)=>f?a:b,veste=/^(mascara|chapeu|capa|oculos|anel|luva|colar|coroa|gorro|medalha|pulseira|bota|roupa|capacete|brinco)/.test(s);
 return{x,f,pl,veste,X:cap2(x),xs:PLX(x),um:pl?q('umas ','uns ')+x:q('uma ','um ')+x,a:q('a','o')+(pl?'s':''),A:q('A','O')+(pl?'s':''),as:q('as','os'),As:q('As','Os'),da:q('da','do')+(pl?'s':''),das:q('das','dos'),na:q('na','no')+(pl?'s':''),minha:q('minha','meu')+(pl?'s':''),Minha:q('Minha','Meu')+(pl?'s':''),ela:q('ela','ele')+(pl?'s':''),Ela:q('Ela','Ele')+(pl?'s':''),essa:q('essa','esse')+(pl?'s':''),uma:q('uma','um'),nenhuma:q('nenhuma','nenhum'),o:q('a','o'),v:(sg,p)=>pl?p:sg,por:veste?'coloquei':'segurei',pos:veste?'colocou':'segurou'}}
// poderes com imagem: [quem, "A {x} da Ana ___", graça, frase de medo]
const PODX=[
['Ana','da Ana',w=>`faz voar. | @praça; ${w}; Ana voar ~voar; *aura Ana ~voar; #whoosh ~voar; !aberto`,'Ela nunca mais usou escada. Nem porta. | Ana voar; +janela; #vidro ~porta; !medio Ana'],
['Pedro','do Pedro',w=>`dá super força. | @cidade; ${w}; Pedro guarda; *energia Pedro ~força; #grave ~força; !medio Pedro`,'Ele espirrou, e o ônibus mudou de rua. | +onibus; Pedro espirrar ~espirrou; *impacto ~ônibus; !aberto'],
['Seu Zé','do Seu Zé',w=>`faz chover. | @campo; ${w}; Seu Zé acenar; *agua Seu Zé ~chover; !medio Seu Zé`,'Só em cima dele. | Seu Zé facepalm ~cima; *agua Seu Zé; #gotas; !close Seu Zé'],
['Dona Rosa','da Dona Rosa',w=>`deixa invisível. | @comercio; ${w}; Dona Rosa acenar; *teletransporte Dona Rosa ~invis; !medio Dona Rosa`,'A fila do banco nunca mais foi a mesma. | M ombros ~fila; Guto assustar ~mesma; !aberto'],
['Bia','da Bia',w=>`solta raio. | @praça; ${w}; Bia rajada ~raio; *raio ~raio; #trovao ~raio; !medio Bia`,'A conta de luz dela é zero. | Bia joia ~zero; *eletrico Bia; !close Bia'],
['Tião','do Tião',w=>`dá velocidade. | @cidade; ${w}; Tião correr ~veloc; *velocidade ~veloc; #whoosh ~veloc; !aberto`,'Ele responde antes da pergunta. | Tião apontar ~responde; Guto ombros ~pergunta; !medio Tião'],
['Guto','do Guto',w=>`fala com cachorro. | @praça; ${w}; Rex sentar; Guto sussurrar Rex ~fala; !grupo`,'O cachorro pediu para ele falar menos. | Rex rugir ~pediu; #latido ~pediu; Guto vergonha ~menos; !medio Guto'],
['Prefeito','do prefeito',w=>`ouve tudo. | @escritório; ${w}; Prefeito procurar ~ouve; *ondasonora Prefeito ~ouve; !medio Prefeito`,'Agora ele sabe o que a cidade acha dele. | Prefeito chorar ~acha; #triste ~acha; !close Prefeito']];
// ---- tramas de quem ganha um objeto com poder ----
const TPOD={
vazia:{t:w=>`${w.A} ${w.x} sem poder`,r:/sem poder|nao (tem|ganha|recebe|funciona)|nenhum poder|vazi|inutil|pior|fraco|roub|ladr|vilao/,f:(w,c)=>`Aí chegou a minha vez. | @praça; H entrar ~vez; M parado; !aberto
A caixa abriu, e ${w.a} ${w.minha} ${w.v('era','eram')} branc${w.o}${w.pl?'s':''}, sem nada. | ${c.eu(-1)}; H assustar ~branc; +caixa; #ding ~abriu; !medio H
Eu ${w.por}. Nada. | H cintura ~${w.por}; H ombros ~nada; #grilosilencio ~nada; !close H
Todo mundo riu. | M rir ~riu; H vergonha; !aberto
Só a Ana veio me abraçar. | Ana abracar H ~abraçar; *coracoes H; !aberto
Ela estava voando, e caiu do ar na mesma hora. | Ana cair ~caiu; #assobio ~caiu; H assustar ~hora; !aberto
Deve ter sido o vento, ela falou. | Ana ombros ~vento; *ventania ~vento; !medio Ana
###
Naquela noite, chegou {v}. | @praça noite; ${c.vx}; V andar ~chegou; *trevas ~noite; #sino ~noite; !aberto
${c.vil?`{Vc} queria ${w.as} ${w.xs} da cidade inteira.`:`Ele usava cem ${w.xs}. Nenhum${w.f?'a':''} era dele.`} | V rir; *aura V; !medio V
A Ana voou para cima ${c.vil?'{dv}':'dele'}. | Ana voar ~voou; V parado; !aberto
Ele pegou o poder dela com dois dedos. | V golpear ~pegou; *magico V ~poder; Ana cair ~dedos; #erro ~poder; !aberto
O Pedro foi. A Bia foi. Ele ficou com tudo. | Pedro cair ~pedro; Bia cair ~bia; *energia V ~ficou; !aberto
°Agora ele voava, soltava raio e fazia chover. | V levitar ~voava; *raio ~raio; *agua V ~chover; !aberto
Só faltava ${w.a} ${w.minha}. | V apontar ~faltava; H assustar; !aberto
Aí eu lembrei da Ana caindo do ar. | *flash ~lembrei; H pensar; !close H
Não tinha sido o vento. | *ideia H ~vento; #ding ~vento; !detalhe H
Pode levar, eu falei. | H mostrarobj ~levar; V rir ~falei; !aberto
Ele ${w.pos} ${w.a} ${w.minha} por cima de tod${w.o}s. | =V rosto ${/^mascara/.test(sa(w.x))?'máscara branca':'nenhum'}; V cintura ~cima; !medio V
E os cem poderes apagaram de uma vez. | V assustar ~apagaram; *curtocircuito V ~apagaram; *flash ~vez; #vidro ~apagaram; !aberto
${w.A} ${w.minha} nunca foi vazi${w.o}. ${w.Ela} desligava ${w.f?'as outras':'os outros'}. | H joia ~desligava; *luzdivina H; !medio H
${c.fim({feliz:`Embaixo de tudo aquilo, tinha um menino assustado. | V encolher ~embaixo; Nico assustar ~menino; !aberto
Ninguém nunca tinha entregado ${w.uma} para ele. | Nico chorar ~entregado; H pensar; !medio Nico
No dia seguinte, a cidade fez ${w.um} nov${w.o}. | @praça manhã; M comemorar; ${c.p('Nico',3)}; Nico comemorar ~nov; *confete ~nov; !aberto
Dá um poder pequeno: ele nunca mais se perde. | H joia ~pequeno; Nico acenar ~perde; !aberto`,triste:`Só que apagou ${w.as} da cidade inteira também. | M assustar ~cidade; *trevas ~inteira; !aberto
A Ana nunca mais voou. | @campo; =Ana rosto nenhum; Ana parado; !medio Ana
Ela diz que não foi culpa minha. | Ana ombros ~culpa; H vergonha ~minha; !aberto
Ela diz isso olhando para o céu. | Ana procurar ~céu; +passaro; #triste ~céu; !close Ana`,virada:`A cidade me carregou no colo. | M comemorar ~carregou; H comemorar; *confete ~colo; !aberto
Em casa, eu olhei ${w.a} ${w.minha} de novo. | @quarto noite; H procurar ~olhei; !medio H
Não era mais branc${w.o}. | ${c.p('H',3)}; H assustar ~branc; *aura H ~mais; #misterio ~branc; !close H
Os cem poderes não apagaram. Eles mudaram de dono. | *energia H ~mudaram; H levitar ~dono; #tadum ~dono; !aberto`})}`},
preco:{t:w=>`O que ${w.a} ${w.x} cobra`,r:/preco|custa|cobra|esquec|memoria|consequenc|troca|perde/,f:(w,c)=>`${w.A} ${w.minha} para o tempo por dez segundos. | @praça; ${c.eu(1)}; H pare ~tempo; M parado ~tempo; #subida ~tempo; !aberto
Eu usei para tudo. Prova, gol, último pastel. | @comercio; H mostrarobj pastel ~pastel; H rir; !medio H
Só que toda vez, sumia uma coisa pequena. | H pensar ~sumia; *interrogacao H ~coisa; !close H
Primeiro, o nome do meu cachorro. | Rex sentar; H ombros ~nome; !grupo
Depois, o gosto do chocolate. | @cozinha; H comer ~gosto; H negar ~chocolate; !medio H
Eu nem liguei. A minha avó também esquece as coisas. | Vó acenar; ${c.p('Vó',3)}; H joia; !aberto
Ela é a mais poderosa da cidade. | Vó magia ~poderosa; *aura Vó ~poderosa; #brilho ~poderosa; !medio Vó
E toda manhã, ela pergunta quem eu sou. | Vó procurar ~pergunta; H acenar ~quem; #triste ~sou; !aberto
###
Uma noite, eu olhei atrás ${w.da} ${w.x}. | @quarto noite; H procurar ~atrás; !medio H
Estava escrito, bem pequeno: obrigado pela lembrança. | H ler ~escrito; H assustar ~lembrança; #tadum ~lembrança; !close H
${w.Ela} não ${w.v('dava','davam')} poder. ${w.Ela} ${w.v('comprava','compravam')}. | *trevas ~comprava; H assustar ~comprava; !detalhe H
Eu corri para contar para todo mundo. | @praça; H correr ~corri; H chamar ~contar; !aberto
Foi quando a torre antiga começou a cair. | +torre; *tremor ~torre; M assustar ~cair; #grave ~cair; !aberto
E a minha avó estava bem embaixo. | Vó parado; *rachadura ~embaixo; H assustar ~avó; !aberto
Dez segundos resolviam. Eu sabia o que ia custar. | H pensar ~sabia; #coracao ~custar; !close H
Eu ${w.por} ${w.a} ${w.x}. | H concordar; *flash ~${w.por}; *aura H; #subida; !medio H
Três segundos. Sumiu o rosto da minha professora. | H correr ~três; *glitch ~sumiu; !aberto
Seis. Sumiu o caminho de casa. | H cambalear ~seis; *glitch ~caminho; !medio H
Dez. Sumiu a voz dela. | H empurrar Vó ~dez; *glitch ~voz; #coracao ~voz; !aberto
A torre caiu no chão vazio. | -; +torre; *explosao ~caiu; *tremor ~chão; !aberto
${c.fim({feliz:`Quem é você?, a minha avó perguntou. | Vó ombros ~você; H ombros; !aberto
Eu também não sabia. | H negar ~sabia; !close H
A gente riu, e se apresentou. | Vó rir ~riu; H rir ~riu; *coracoes ~apresentou; !aberto
Hoje, ${w.as} ${w.xs} ficam na gaveta. | @sala; =Vó rosto nenhum; =H rosto nenhum; H negar ~gaveta; Vó sentar; !aberto
E toda manhã, alguém lembra uma coisa nova. | Vó apontar ~lembra; H comemorar ~nova; #ding ~nova; !aberto`,triste:`Uma senhora me abraçou chorando. | Vó abracar H ~abraçou; Vó chorar ~chorando; !aberto
Ela falou um nome bonito. | Vó sussurrar ~nome; !close Vó
Eu falei que não conhecia ninguém com aquele nome. | H negar ~conhecia; #triste ~ninguém; !close H
Era o meu. | -; +torre; *trevas; #triste`,virada:`A minha avó olhou para mim, e lembrou de tudo. | Vó assustar ~lembrou; *luzdivina Vó ~tudo; !medio Vó
Atrás ${w.da} ${w.x}, apareceu mais uma linha. | H ler ~linha; #misterio ~linha; !medio H
Saldo insuficiente. Cobrar da cidade. | H assustar ~cobrar; #erro ~insuf; !close H
E a praça inteira se olhou, sem se conhecer. | M ombros ~conhecer; *glitch ~inteira; #tadum ~conhecer; !aberto`})}`},
medo:{t:w=>`Do que ${w.a} ${w.x} ${w.v('é feita','são feitas').replace(/feita/,w.f?'feita':'feito')}`,r:/medo|monstro|escolhe|pesadelo/,dem:w=>`Ninguém escolhe o poder. ${w.A} ${w.x} ${w.v('escolhe','escolhem')}. | @praça; +caixa; M ombros ~escolhe; #misterio ~escolhe; !aberto
O Tião tem pavor de altura. ${w.f?'A':'O'} dele voa. | ${usaX(w.x,'Tião',0)||'Tião parado'}; Tião voar ~voa; Tião surtar ~pavor; !aberto
A Bia tem vergonha de falar. ${w.f?'A':'O'} dela solta trovão pela boca. | ${usaX(w.x,'Bia',1)||'Bia parado'}; Bia vergonha ~vergonha; Bia cantar ~trovão; *ondasonora Bia ~trovão; #trovao ~trovão; !medio Bia
O prefeito odeia ficar sozinho. ${w.f?'A':'O'} dele faz cópias. | ${usaX(w.x,'Prefeito',3)||'Prefeito parado'}; Prefeito cintura; *clones Prefeito ~cópias; !medio Prefeito
Todo mundo acha que é azar. | M facepalm ~azar; #trombone ~azar; !aberto`,f:(w,c)=>`Na minha vez, me fizeram uma pergunta. | @praça; Prefeito apontar H ~pergunta; H parado; !aberto
Do que você tem medo? | Prefeito chamar ~medo; #misterio ~medo; !medio Prefeito
De nada, eu falei. | H cintura ~nada; ${c.eu(-1)}; !medio H
${w.A} ${w.x} não ${w.v('acendeu','acenderam')}. | H assustar ~não; #erro ~acend; !close H
###
Naquela noite, alguma coisa subiu do bueiro. | @cidade noite; V levantar ~subiu; *fumaca V ~subiu; #grave ~subiu; !aberto
{Vc} era do tamanho de uma casa, e ainda estava crescendo. | V crescer ~crescendo; *tremor ~crescendo; !aberto
A Bia soltou o trovão mais alto da vida dela. | Bia cantar ~trovão; *ondasonora Bia ~trovão; #trovao ~trovão; !aberto
Ele cresceu mais. | V crescer ~cresceu; !aberto
O Tião voou em volta, gritando. | Tião voar ~voou; Tião surtar ~gritando; V rir; !aberto
E ele cresceu de novo. | V crescer ~cresceu; *trevas ~novo; !aberto
Aí eu olhei para ${w.a} ${w.minha}, apagad${w.o}. | H procurar ~olhei; !close H
Altura. Vergonha. Solidão. | *flash; *ideia H ~solid; H pensar; !close H
Cada poder era um medo que ninguém contou. | *ideia H ~medo; #ding ~medo; !detalhe H
E ${c.vil?'{v}':'o monstro'} comia exatamente isso. | V comer ~comia; #tadum ~isso; !medio V
Então eu falei a verdade, bem baixinho. | H sussurrar ~verdade; !close H
Eu tenho medo de vocês me esquecerem. | H chorar ~esquecerem; #coracao; !close H
${w.A} ${w.x} ${w.v('acendeu','acenderam')} inteir${w.o}${w.pl?'s':''}. | ${c.p('H',3)}; *luzdivina H ~acend; H assustar ~acend; #brilho ~acend; !medio H
E a praça inteira falou o meu nome. | M chamar ~falou; H comemorar ~nome; *aura H ~nome; !aberto
Um por um, todo mundo contou o seu medo em voz alta. | M sussurrar ~contou; V encolher ~medo; !aberto
E a cada medo, ele encolhia. | V encolher ~encolhia; #descida ~encolhia; !aberto
${c.fim({feliz:`Ficou do tamanho de um gato. | V encolher ~gato; H rir ~gato; !aberto
Ele também tinha um medo. De dormir sozinho. | V chorar ~sozinho; H pensar; !medio V
Hoje ele dorme na prefeitura, no colo do prefeito. | @escritório; Prefeito sentar; V dormir ~dorme; *coracoes ~colo; !aberto`,triste:`Só o prefeito não quis falar. | Prefeito negar ~quis; Prefeito silencio ~falar; !close Prefeito
O monstro ficou do tamanho certo para caber embaixo de uma cama. | @quarto noite; +cama; *trevas ~embaixo; !medio
Está lá até hoje. Na casa dele. | Prefeito dormir; +cama; #grave ~hoje; #triste ~casa; !medio Prefeito`,virada:`Quando ficou pequeno, ele falou. | V assustar ~pequeno; V sussurrar ~falou; !close V
Eu também tenho medo. | V chorar ~medo; H assustar ~também; !aberto
De quê?, eu perguntei. | H chamar ~quê; !close H
Do que mora embaixo de mim. | V apontar ~embaixo; *rachadura ~mora; *tremor ~mim; #tadum ~mim; !aberto`})}`},
igual:{t:w=>`${w.A} ${w.x} proibid${w.o}${w.pl?'s':''}`,r:/igual|proibid|amaldic|perigos|banid|antig/,f:(w,c)=>`Nunca existiram dois poderes iguais. | @praça; M negar ~iguais; !aberto
Até a minha vez. | H entrar ~vez; !medio H
Quando ${w.a} ${w.minha} ${w.v('saiu','saíram')} da caixa, a praça ficou muda. | ${c.eu(3)}; M assustar ~muda; +caixa; #grilosilencio ~muda; !aberto
Era igual ${w.f?(w.pl?'às':'à'):(w.pl?'aos':'ao')} do Homem da Ponte. | *flash ~igual; V parado; ${c.p('V',3)}; #misterio ~ponte; !medio V
Vinte anos atrás, ele usou o poder, e a ponte caiu. | +ponte; V empurrar ~usou; *tremor ~caiu; #grave ~caiu; !aberto
Ninguém nunca mais viu ele. | V sair ~viu; *fumaca ~viu; !aberto
Me mandaram esconder ${w.a} ${w.x} no porão. | Prefeito apontar ~mandaram; H chorar ~esconder; !aberto
°Eu escondi. Mas ${w.ela} ${w.v('brilhava','brilhavam')} toda noite. | @masmorra; H procurar ~brilh; *magico H ~brilh; !medio H
###
Ontem, a ponte nova rachou. | @cidade; +ponte; *rachadura ~rachou; *tremor ~rachou; #grave ~rachou; !aberto
Com o ônibus da escola em cima. | +onibus; *exclamacao ~cima; #sirene ~cima; !aberto
A Ana voou, mas só carregava um por vez. | Ana voar ~voou; Guto levitar ~carregava; !aberto
O Pedro segurou um lado, e o outro lado afundou. | +ponte; Pedro carregar ~segurou; *tremor ~afundou; !aberto
Eu corri até o porão. | H correr ~corri; !aberto
Eu ${w.por} ${w.a} ${w.x}. | ${c.eu(3)}; *aura H ~${w.por}; *luzdivina H; #subida; !medio H
E ouvi uma voz: segura do lado esquerdo. | H procurar ~voz; #misterio ~voz; !close H
Eu segurei. A ponte parou de cair. | +ponte; H carregar ~segurei; *energia H ~segurei; !aberto
Aí eu entendi. Ele não derrubou a ponte. | *ideia H ~entendi; H assustar ~derrubou; !close H
Ele segurou sozinho, até o último passar. | *flash; V carregar ~segurou; +ponte; *luzdivina V; !aberto
O ônibus estava quase lá. As minhas mãos, quase soltando. | +onibus; H carregar; *gota H ~soltando; #coracao ~quase; !aberto
E alguém segurou do outro lado. | ${c.p('V',3)}; V carregar ~segurou; H assustar ~outro; #tadum ~lado; !aberto
${c.fim({feliz:`Era ele, vinte anos mais velho. | V carregar; H comemorar ~ele; *aura V ~velho; !medio V
Sozinho não dá, ele falou. Eu já tentei. | V rir ~tentei; H rir; !aberto
O ônibus passou, e a cidade pediu desculpa. | @praça; M reverencia ~desculpa; V vergonha; !aberto
A ponte agora tem dois nomes: o dele e o meu. | +ponte; H joia ~meu; V joia ~dele; *confete ~nomes; !aberto`,triste:`O ônibus passou, e eu corri para ver quem era. | H correr ~corri; !aberto
Não tinha ninguém. | H procurar ~ninguém; #triste ~ninguém; !medio H
Só duas marcas de mão na pedra. | -; +pedra; *magico ~marcas; #misterio ~pedra
Uma nova. Uma de vinte anos atrás. | H ajoelhar ~nova; H chorar ~atrás; #triste ~atrás; !close H`,virada:`Ele tirou ${w.a} ${w.x}. | =V rosto nenhum; V vergonha ~tirou; !medio V
Era o prefeito. | Prefeito vergonha ~prefeito; H assustar ~prefeito; #tadum ~prefeito; !aberto
O mesmo que contou a história errada por vinte anos. | Prefeito silencio ~errada; H bravo ~errada; !close Prefeito
Ninguém acredita em herói que tem medo de contar, ele falou. | Prefeito chorar ~medo; H bracoscruzados; !aberto`})}`}};
// ---- tramas de quem ganha uma coisa sem poder ----
const TCOI={
pararam:{t:w=>`O dia em que ${w.as} ${w.xs} pararam`,f:(w,c)=>`Menos eu. | @praça; H negar ~menos; !close H
§ME
Eu nunca ${c.t.nasce||c.t.tem?'tive':'recebi'} ${w.pl?w.x:w.um}. | H ombros ~nunca; #triste ~nunca; !medio H
Me chamavam de Sem. | M apontar ~chamavam; H vergonha ~sem; !aberto
Eu aprendi a fazer tudo do jeito antigo. | @quarto; H escrever ~aprendi; H joia ~antigo; !medio H
A minha avó me ensinou. Ela falou que um dia ia servir. | Vó apontar ~ensinou; H concordar; #misterio ~servir; !aberto
###
Numa quinta-feira, ${w.as} ${w.xs} da cidade inteira pararam. | @praça; M assustar ~pararam; *curtocircuito ~pararam; #erro ~pararam; !aberto
O prefeito sentou no chão e esperou alguém explicar. | Prefeito sentar ~sentou; !medio Prefeito
Ninguém sabia nem voltar para casa. | M procurar ~casa; *interrogacao ~sabia; !aberto
Aí todo mundo olhou para mim. | M apontar ~mim; H assustar ~mim; !aberto
Como você faz?, a Dona Rosa perguntou. | Dona Rosa chamar ~como; H pensar; !aberto
Eu ensinei a cidade a viver um dia sem. | H apontar ~ensinei; M concordar; #ding ~sem; !aberto
Depois eu subi na torre, para descobrir por quê. | +torre; H escalar ~subi; !aberto
Lá em cima tinha uma alavanca bem velha. | @masmorra; +maquina; H procurar ~alavanca; !medio H
E uma placa: desligue, se esquecerem como era antes. | +placa; H ler ~placa; H assustar ~antes; #tadum ~antes; !close H
Alguém tinha desligado de propósito. | H procurar ~propósito; #misterio ~alguém; !medio H
${c.fim({feliz:`A minha avó estava sentada do lado, comendo um pão. | Vó sentar; Vó comer ~pão; H assustar ~avó; !aberto
Demorou, ela falou. Já podem ligar. | Vó joia ~ligar; H rir ~ligar; !aberto
Agora, toda quinta-feira, a cidade desliga sozinha. | @praça tarde; M sentar ~desliga; H acenar; !aberto
E ninguém me chama mais de Sem. Chamam de quinta-feira. | M chamar ~chamam; H rir ~quinta; #tadum ~quinta; !aberto`,triste:`Eu liguei de novo. A cidade comemorou. | H empurrar ~liguei; M comemorar ~comemorou; *confete; !aberto
Na sexta, ninguém mais lembrava do que aprendeu. | @praça; M ombros ~lembrava; !aberto
Nem de quem ensinou. | H acenar; M andar ~quem; #triste ~ensinou; !aberto
Eu voltei a me chamar Sem. | H andar ~voltei; #triste; !close H`,virada:`Embaixo da placa, tinha uma assinatura. | H ler ~assinatura; !close H
Era a minha letra. | H assustar ~letra; *exclamacao H ~letra; #tadum ~letra; !close H
Com a data de amanhã. | *glitch ~data; H cambalear ~amanhã; #misterio ~amanhã; !aberto`})}`},
trocado:{t:w=>`${w.A} ${w.x} com o nome errado`,obj:1,f:(w,c)=>`${w.A} ${w.minha} ${w.v('veio','vieram')} com um nome escrito embaixo. | @praça; ${c.eu(1)}; H ler ~nome; !medio H
E não era o meu. | H assustar ~era; #erro ~meu; !close H
Estava escrito Alba. | H ombros ~alba; #misterio ~alba; !close H
Ninguém na cidade conhecia nenhuma Alba. | M negar ~conhecia; !aberto
Usa assim mesmo, falaram. Mas comigo, nunca funcionou direito. | H facepalm ~funcionou; *fumaca H ~direito; #trombone ~direito; !medio H
###
Um dia, eu achei uma rua que não estava no mapa. | @cidade; H assustar ~rua; #misterio ~mapa; !aberto
Era atrás da padaria, e só cabia uma pessoa. | @comercio; H furtivo ~atrás; !medio H
No fim dela, uma senhora olhava pela janela. | @cidade tarde; +janela; Alba parado; H procurar ~senhora; !aberto
A senhora não tinha ${w.nenhuma}. | Alba ombros ~tinha; !medio Alba
Faz setenta anos que eu estou esperando ${w.a} ${w.minha}, ela falou. | Alba chorar ~setenta; #triste ~setenta; !close Alba
Eu perguntei o nome dela. Eu já sabia. | H chamar ~perguntei; !close H
Alba. | Alba acenar ~alba; *luzdivina Alba; #ding ~alba; !medio Alba
Eu entreguei, e ${w.v('acendeu','acenderam')} na mão dela. | H mostrarobj ~entreguei; ${c.p('Alba',3)}; *aura Alba ~acend; #brilho ~acend; !aberto
Aí ela abriu uma caixa cheia de poeira. | Alba apontar ~caixa; +caixa; *poeira ~poeira; !aberto
Trouxeram errado, no dia em que eu nasci, ela falou. Tem um nome embaixo. | Alba ombros ~errado; H procurar ~nome; !aberto
${c.fim({feliz:`Era o meu. Guardad${w.o} por setenta anos. | H assustar ~meu; ${c.p('H',3)}; *luzdivina H ~meu; #tadum ~meu; !close H
Encaixou como se fosse de ontem. | H comemorar ~encaixou; *confete ~ontem; !medio H
Hoje, a rua dela está no mapa. | @cidade; Alba acenar; M andar ~mapa; H acenar; !aberto
Fui eu que desenhei. Ficou torta. É a mais visitada. | H escrever ~desenhei; Alba rir ~torta; #ding ~visitada; !aberto`,triste:`Era o meu. | H assustar ~meu; ${c.p('H',3)}; *luzdivina H; !close H
No outro dia, eu voltei com um bolo. | @cidade; H andar ~voltei; +bolo; !medio H
A janela estava fechada, e a rua não estava mais lá. | H procurar ~rua; -; +janela; #triste ~fechada
Mas ${w.v('acende','acendem')} toda tarde, na hora em que ela olhava. | @cidade tarde; H chorar ~acende; *aura H ~acende; #triste ~olhava; !close H`,virada:`O nome era o do prefeito. | H assustar ~prefeito; #erro ~prefeito; !close H
E ${w.a} do prefeito tinha o nome da Dona Rosa. | @praça; Prefeito assustar; Dona Rosa ombros ~rosa; !aberto
A cidade inteira passou a noite trocando. | @praça noite; M correr ~trocando; !aberto
Ninguém nunca tinha usado ${w.a} cert${w.o}. | M assustar ~certo; *magico ~nunca; #tadum ~cert; !aberto`})}`}};
// ---- tramas para "ninguém pode", "quem faz isso vira aquilo" ----
const TREG={juntos:{t:'A regra só pega quem está sozinho',f:(r,c)=>`Uma vez, os gêmeos da padaria ${r.v.pt==='foi'?'foram':r.v.pt.replace(/ou$/,'aram').replace(/eu$/,'eram').replace(/iu$/,'iram')}${r.c} juntos. | @comercio; Davi ${r.a||'acenar'}; Davi rir; Dani ${r.a||'acenar'}; !grupo
Não aconteceu nada. Falaram que foi sorte. | Davi ombros ~nada; Dani ombros ~sorte; #misterio ~sorte; !grupo
Ontem, a minha irmã ${r.v.pt}${r.c}. Sozinha, no quarto. | @quarto noite; Irmã ${r.a||'vergonha'}; !medio Irmã
Ela ${r.k.pt}. | ${r.k.fx('Irmã')}; H assustar; #triste; !aberto
É a regra, a cidade falou. E foi jantar. | @praça noite; M ombros ~regra; M sair ~jantar; !aberto
###
Eu passei a noite fazendo conta. | @quarto noite; H escrever ~conta; +lousa; #subida; !medio H
O padeiro. O carteiro. A minha irmã. | H apontar; *flash; H pensar; !close H
Todo mundo que a regra pegou estava sozinho. | *ideia H ~sozinho; H assustar ~sozinho; #ding ~sozinho; !close H
E os gêmeos, não. | Davi acenar; Dani acenar; #ding ~gêmeos; !grupo
De manhã, eu contei o plano no meio da praça. | @praça manhã; H chamar ~plano; M parado; !aberto
Ninguém se mexeu. | M silencio ~mexeu; #grilosilencio; !aberto
Então eu fechei os olhos, e ${r.v.e}${r.c}. | H ${r.a||'vergonha'}; #coracao; !close H
A regra começou a me pegar. | ${r.k.fx('H')}; *tremor ~pegar; #erro ~pegar; !medio H
Aí a minha avó ${r.v.pt} também. | Vó ${r.a||'joia'}; H assustar ~avó; !aberto
Depois o Seu Zé. Depois a praça inteira, de uma vez. | Seu Zé ${r.a||'joia'}; M ${r.a||'comemorar'} ~inteira; !aberto
A regra não sabia quem pegar primeiro. | *interrogacao ~sabia; *glitch ~pegar; #erro ~primeiro; !aberto
E quebrou, com barulho de copo. | *flash ~quebrou; *impacto ~quebrou; #vidro ~quebrou; M comemorar ~copo; !aberto
${c.fim({feliz:`A minha irmã voltou. | Irmã levantar ~voltou; *luzdivina Irmã ~voltou; H comemorar; !aberto
Sabe a primeira coisa que ela fez? | Irmã pensar; #misterio; !close Irmã
Ela ${r.v.pt}. E eu, junto. | Irmã ${r.a||'rir'}; H ${r.a||'rir'} ~junto; *coracoes ~junto; !aberto`,triste:`Um por um, todo mundo voltou. | M comemorar ~voltou; *confete; !aberto
A regra devolve na ordem em que pegou. A minha irmã foi a última. | H procurar ~última; #triste ~última; !medio H
Todo dia, eu sento do lado dela e espero. | Irmã parado; H sentar ~sento; #triste; !aberto
Hoje, ela piscou. | Irmã acenar ~piscou; H assustar ~piscou; *luzdivina Irmã ~piscou; !close Irmã`,virada:`A minha irmã voltou. Todo mundo voltou. | Irmã comemorar ~voltou; M comemorar; *confete; !aberto
Até quem ninguém lembrava de ter perdido. | *luzdivina ~perdido; Moça andar ~quem; #misterio ~lembrava; !aberto
Uma moça veio direto na minha avó. | Moça andar ~veio; Vó assustar ~avó; !aberto
E falou: oi, filha. | Moça acenar ~oi; Vó chorar ~filha; H assustar ~filha; #tadum ~filha; !aberto`})}`}};
// ---- tramas para mundos com um acontecimento ou um jeito de ser ----
const TMUN={nove:{t:'A casa número nove',f:c=>`Só uma casa escapa. | @cidade; +casa; H apontar ~casa; #misterio ~escapa; !medio H
A número nove, no fim da rua. Lá, isso nunca aconteceu. | +casa; M negar ~nunca; !aberto
Dizem que está vazia. | Guto ombros ~vazia; Bia ombros; !grupo
Mas toda noite, a luz acende. | @cidade noite; +casa; *luzdivina ~acende; H assustar ~acende; #ding ~acende; !medio H
A minha avó sempre atravessa a rua para não passar na frente. | Vó andar ~atravessa; H pensar ~frente; !aberto
###
Ontem, eu bati na porta. | @cidade noite; +porta; H chamar ~bati; #toctoc ~bati; !medio H
Ela abriu antes. | +porta; H assustar ~antes; #porta ~abriu; !close H
Lá dentro, {v} tomava café na frente de uma cadeira vazia. | @sala noite; V sentar; +cadeira; H furtivo; !aberto
Fui eu que deixei a cidade assim, ele falou. | V vergonha ~deixei; !medio V
Eu perguntei por quê. | H chamar ~perguntei; !close H
Para alguém conseguir me achar quando voltasse. | V chorar ~voltasse; #triste ~achar; !close V
Ele me mostrou uma foto. Uma menina de sete anos. | V mostrarobj ~foto; Menina acenar ~menina; !grupo
Eu conhecia aquele sorriso. | H assustar ~sorriso; #tadum ~sorriso; !close H
Tem um igual na minha casa. Com setenta anos a mais. | Vó rir ~igual; *luzdivina Vó ~setenta; !medio Vó
Eu busquei a minha avó pela mão. | @cidade noite; Vó andar; H andar ~busquei; !aberto
${c.fim({feliz:`Eles ficaram um minuto inteiro sem falar. | @sala noite; V parado; Vó parado; #subida; !grupo
Aí ela provou o café, e reclamou do açúcar. | Vó comer ~provou; Vó negar ~reclamou; V rir ~açúcar; !grupo
Naquela noite, a cidade voltou ao normal. | @praça noite; M comemorar ~normal; *magico ~voltou; !aberto
Eu tenho um pouco de saudade. Só um pouco. | H ombros ~saudade; H rir ~pouco; !close H`,triste:`A luz da casa nove estava apagada. | +casa; *trevas ~apagada; H assustar ~apagada; #triste ~apagada; !medio H
A cadeira ainda balançava. | @sala noite; -; +cadeira; #triste ~balançava
Naquela noite, a cidade voltou ao normal. | @praça noite; M ombros ~normal; !aberto
Ninguém comemorou. | Vó chorar; H abracar Vó; #triste; !aberto`,virada:`Ela olhou para ele e ficou branca. | @sala noite; Vó assustar ~branca; V acenar; !aberto
Eu não tenho pai, ela falou. Eu inventei um. | Vó negar ~pai; H assustar ~inventei; #tadum ~inventei; !close Vó
Ele sorriu, e começou a sumir. | V rir ~sorriu; *teletransporte V ~sumir; #misterio ~sumir; !medio V
E a cidade começou a sumir junto. | @praça noite; *glitch ~sumir; M assustar ~junto; H assustar; #grave ~junto; !aberto`})}`}};
// ---- objeto encontrado que faz alguma coisa (história livre) ----
function leDom(txt){const m=txt.match(/\b(?:encontr\w+|ach\w+|ganh\w+|descobr\w+|compr\w+|receb\w+|herd\w+|tem|com|cri\w+|invent\w+)\s+(um|uma)\s+([a-zà-ÿ]+(?:\s+(?!que\b)[a-zà-ÿ]+)?)\s+(?:m[aá]gic[oa]\s+)?que\s+([a-zà-ÿ]+\b[^.,;!?]*)/i);if(!m||papelDe(sa(m[2]).split(' ')[0]))return null;const Y=m[3].trim();if(!/^(faz|para|muda|mostra|abre|realiza|transforma|deixa|d[aá]|fala|volta|apaga|cria|vira|controla|l[eê]|v[eê]|traz|rouba|cura|desenha|torna|permite|diz|conta|prev[eê]|congela|copia|troca)/i.test(Y))return null;return{x:m[2].toLowerCase().replace(/ m[aá]gic[oa]$/,''),Y:Y.replace(/ (e|mas) .*$/i,'').toLowerCase()}}
const TDOM=(w,c,Y)=>`${c.quem} encontrou ${w.um} atrás da padaria. | ${c.lc}; ${c.p('H',1)||'H procurar'}; H procurar ~encontrou; ${pecaX(w.x)||'+caixa'}; #misterio ~encontrou; !medio H
${w.Ela} ${Y}. | ${c.p('H',1)||'H mostrarobj'}; H assustar; *magico H; #brilho; !close H
${c.ap}
{H} testou com uma bobagem. Funcionou. | H joia ~funcionou; *aura H ~funcionou; #ding ~funcionou; !medio H
Testou de novo. E de novo. Foram onze vezes até o almoço. | H comemorar ~onze; *magico H ~novo; !aberto
${c.ali}Só que, a cada vez, a sombra de alguém sumia da rua. | @cidade; M assustar ~sombra; *trevas ~sumia; #misterio ~sumia; !aberto
Primeiro a do padeiro. Ele nem percebeu. | Padeiro acenar; !medio Padeiro
Depois a do cachorro. Ele percebeu. | Rex assustar ~percebeu; #latido ~percebeu; !medio Rex
###
Naquela noite, bateram na porta. | @cidade noite; +porta; H assustar ~porta; #toctoc ~porta; !medio H
Era {v}, com um saco cheio de sombras. | V parado ~era; *trevas ~sombras; !aberto
${w.essa[0].toUpperCase()+w.essa.slice(1)} ${w.x} ${w.v('é meu','são meus').replace('meu',w.f?'minha':'meu')}, falou. Não faz de graça. Faz fiado. | V apontar ~graça; #erro ~fiado; !medio V
E hoje é dia de pagar. | V apontar H ~pagar; H assustar ~pagar; #sino ~pagar; !aberto
{H} olhou para o chão. A sua sombra era a última da cidade. | H procurar ~chão; *trevas ~última; #coracao ~última; !close H
Dava para usar mais uma vez, e fugir. | H pensar ~fugir; !close H
{H} usou. Mas não fugiu. | *aura H ~usou; H concordar ~fugiu; #subida ~usou; !medio H
Usou para abrir o saco. | V assustar ~abrir; *explosao V ~abrir; *flash ~abrir; !aberto
As sombras voltaram correndo para casa. | @cidade; M comemorar ~voltaram; *ventania ~correndo; #whoosh ~correndo; !aberto
${c.fim({feliz:`Sobrou uma sombra pequena, sem dono. | V chorar ~pequena; H procurar ~sobrou; !aberto
Era {dv}. Fazia anos que não se viam. | V assustar ~era; *luzdivina V ~anos; !medio V
{H} devolveu ${w.a} ${w.x}. Quitad${w.o}. | H mostrarobj ~devolveu; V reverencia ~quitad; #moeda ~quitad; !aberto`,triste:`Todas, menos a de {H}. | H procurar ~menos; #triste ~menos; !close H
Alguém tinha que ficar para segurar o saco aberto. | H ombros ~alguém; #triste ~aberto; !medio H
De tarde, quando todo mundo tem sombra, {H} acena para as dos outros. | @cidade tarde; H acenar ~acena; M andar; #triste ~outros; !aberto`,virada:`{Vc} sorriu. Era isso que faltava. | V rir ~sorriu; !close V
Procuro alguém que devolva há trezentos anos, falou. | V reverencia ~devolva; H assustar ~trezentos; !aberto
Deixou o saco vazio no chão, e foi embora assobiando. | V sair ~embora; #assobio ~assobiando; !aberto
O saco servia direitinho na mão de {H}. | H assustar ~servia; *aura H ~mão; #tadum ~mão; !close H`})}`;
// ---- escolhe e monta ----
function escolheT(S,G,ks=Object.keys(G)){if(S.tr&&G[S.tr])return S.tr;const pd=sa((S.mais||[]).join(' ')+' '+S.txt),q=ks.find(k=>G[k].r&&G[k].r.test(sa((S.mais||[]).join(' ')))&&(S.mais||[]).length)||(S.vil?(G.vazia?'vazia':G.roubo?'roubo':null):null);return S.tr=q||sorte(ks.filter(k=>!(PREF.usT||[]).includes(k)))||sorte(ks)}
function tramaNova(S,R,c,el){const nest=`${cap2('nest'+(/^(vila|cidade|escola|rua|ilha|aldeia)$/.test(S.onde)?'a':'e'))} ${S.onde}`,lug='@'+(S.lugar?NOMEPRE[S.lugar].toLowerCase():S.onde==='escola'?'escola':'praça')+(S.ceu==='noite'?' noite':'');c.vil=S.vil;
 const pes=['Meu nome é {H}. | H acenar; !medio H'];if(S.det)pes.push(c.D.pl);if(S.obj||S.objL)pes.push(c.O.pl);if(c.ali)pes.push(c.ali.trim());const me=pes.join('\n'),rab=S.obj||S.objL?'\n'+c.O.ec:'',eco=x=>S.obj||S.objL?x.replace('\n###\n','\n'+c.O.fa+'\n###\n'):x;
 if(S.t){const t=S.t,w=palX(t),G=t.poder?TPOD:TCOI,ks=S.falta?['pararam']:Object.keys(G).filter(k=>!(G[k].obj&&t.nasce)&&!(k==='roubo'&&t.nasce)&&!(G[k].so&&!(t.nasce||t.tem||t.Y))),k=escolheT(S,G,ks),T=G[k];c.t=t;c.p=(N,i)=>usaX(w.x,N,i)||`${N} parado`;c.eu=i=>usaX(w.x,'H',i)||'H parado';c.vx=c.p('V',3);
  if(!S.vil){if(k==='vazia')el.V='vampiro gigante com chapéu e capa roxa';if(k==='roubo')el.V='homem com máscara roxa e capa preta';if(k==='igual')el.V='homem com capa azul';if(k==='medo')el.V=monT()}el.Rex='cachorro marrom';el.Ana='menina com cabelo loiro';el.Pedro='menino com cabelo ruivo';el.Nico='menino com cabelo preto e roupa cinza';el.Alba='vovó com vestido azul';
  const todos=['Dona Rosa','Seu Zé','Guto','Bia','Tião'].map((N,i)=>usaX(w.x,N,i)).filter(Boolean).join('; '),idade=t.nasce||t.tem?'':` aos ${t.id||(t.id_=t.id_||sorte(['sete','dez','doze']))} anos`,a1=t.so?`${nest}, todo mundo ganha um superpoder${idade}. | ${lug}; M comemorar ~ganha; *luzdivina ~super; #brilho ~super; !aberto\nEle vem dentro de ${w.um}. | -; ${pecaX(w.x)||'+caixa'}; #ding`:`${nest}, todo mundo ${t.nasce?'nasce com':t.usa?'usa':t.tem?'tem':'ganha'} ${w.pl||!t.art?w.x:w.um}${idade}. | ${lug}; ${todos?todos+'; ':''}${pecaX(w.x)?pecaX(w.x)+'; ':''}M comemorar; #brilho; !aberto\n${t.poder?`Cada ${w.uma} dá um superpoder diferente. | M magia ~super; *magico ~super; *energia ~diferente; #subida ~super; !aberto`:t.Y?`Cada ${w.uma} ${t.Y}. | ${c.p('Dona Rosa',0)}; Dona Rosa assustar; *magico Dona Rosa; !medio Dona Rosa`:''}`;
  let dem='',ex=[];if(t.poder&&!T.dem){const l=embar(PODX).filter(p=>p[0]!=='Ana'),it=(p,i)=>`${w.A} ${w.x} ${p[1]} ${w.pl?p[2](c.p(p[0],i)).replace(/^(\S+)/,z=>({faz:'fazem','dá':'dão',deixa:'deixam',solta:'soltam',fala:'falam',ouve:'ouvem'})[z]||z):p[2](c.p(p[0],i))}\n${p[3]}`,A=PODX[0];dem=it(A,0)+'\n'+it(l[0],1);ex=l.slice(1,6).map((p,i)=>[1,it(p,i+2)])}else if(T.dem)dem=T.dem(w);else{const ds=w.pl?embar([[`O Seu Zé usa ${w.as} dele para espantar pombo. | ${c.p('Seu Zé',1)}; Seu Zé golpear ~espantar; +passaro; !medio Seu Zé`,`Os pombos já se acostumaram. | +passaro; Seu Zé facepalm; !medio Seu Zé`],[`A Dona Rosa aluga ${w.as} dela por hora. | @comercio; ${c.p('Dona Rosa',0)}; Dona Rosa chamar ~aluga; +placa; !medio Dona Rosa`,`Tem fila até quinta. | M andar; !aberto`],[`O prefeito diz que ${w.as} dele são ${w.f?'as maiores':'os maiores'}. | @praça; ${c.p('Prefeito',3)}; Prefeito cintura ~maiores; +trofeu`,`Ele mesmo mediu. | Prefeito joia; !close Prefeito`],[`O Guto já perdeu ${w.as} dele duas vezes. | Guto procurar ~perdeu; !medio Guto`,`Na segunda, estavam nas costas do cachorro. | Rex correr; Guto correr; #latido; !aberto`]]):demos({tipo:'tem',g:w.f?'f':'m',x:w.x}).filter(d=>!/cabelo/.test(d[0])||/^numero|^marca/.test(sa(w.x)));dem=ds[0].join('\n');ex=ds.slice(1,4).map(d=>[1,d.join('\n')])}
  let f=T.f(w,c);if(S.paz)f=f.split('\n').filter(l=>!/golpear|socar/.test(l)).join('\n');
  const v=S.vil?(S.vil.fem?'a ':'o ')+S.vil.w.toLowerCase():k==='vazia'?'o Colecionador':k==='igual'?'o Homem da Ponte':k==='roubo'?'o Ladrão':'o monstro';return{tx:a1.trim()+'\n'+dem+'\n'+(f.includes('§ME')?eco(f).replace('§ME',me):me+'\n'+eco(f))+rab,tit:T.t(w),extra:ex,v,ov:S.vil?.fem?'a':'o',X:{n:w.x,g:w.f?'f':'m',m:w.x},k}}
 if(['proibido','quem'].includes(R.tipo)&&(S.tr==='juntos'||!S.tr&&!S.vil&&!((PREF.usT||[]).at(-1)==='juntos')&&Math.random()<.8)){S.tr='juntos';const ds=demos(R),T=TREG.juntos;el.Davi='menino com cabelo ruivo e camisa verde';el.Dani='menina com cabelo ruivo e vestido verde';el['Irmã']='menina com cabelo ruivo';el['Moça']='mulher com vestido branco';const ab=`${nest}, ${S.R}. | ${lug}; ${R.a?'M '+R.a+' ~'+R.v.inf:'M apontar'}; !aberto`+(R.tipo==='proibido'?`\nQuem ${R.v.p}${R.c}, ${R.k.p}. | ${act('Seu Zé',R)}; ${R.k.fx('Seu Zé')}; #erro; !medio Seu Zé`:'');return{tx:ab+'\n'+ds[0].join('\n')+'\n'+me+'\n'+eco(T.f(R,c))+rab,tit:T.t,extra:ds.slice(1,4).map(d=>[1,d.join('\n')]),v:'o Guardião',ov:'o',k:'juntos'}}
 if(S.iv||['evento','livre'].includes(R.tipo)){const us=PREF.usT||[];if(S.iv)S.tr='invasao';else if(!['nove','culpa'].includes(S.tr))S.tr=S.vil?'nove':us.at(-1)==='culpa'?'nove':us.at(-1)==='nove'?'culpa':sorte(['nove','culpa']);const ds=demos(R),T=TMUN[S.tr];
  if(S.iv){const p0=S.iv.v.split(' ')[0],n=/s$/.test(p0)&&!S.iv.um,sg=S.iv.v.split(' ').map(z=>n?z.replace(/ões$/,'ão').replace(/ns$/,'m').replace(/res$/,'r').replace(/([aeoô])s$/,'$1'):z).join(' '),d=papelDe(sa(sg).split(' ')[0]),f=FEMX(sg);el.V=d?sg:/formiga|besouro|barata|inseto|escorpi/.test(sa(sg))?'monstro gigante inseto #'+(S.seed%9999):/alien|extraterr/.test(sa(sg))?'alienígena verde':'monstro gigante #'+(S.seed%9999);const E1=f?'ela':'ele',x=T.f(c).replace(/\{EL\}/g,cap2(E1)+(n?'s':'')).replace(/\{el\}/g,E1+(n?'s':'')).replace(/\{N\}/g,n?'m':'').replace(/o\{RAM\}/g,n?'aram':'ou').replace(/\{OMAIOR\}/g,n?(f?'A maior delas':'O maior deles'):cap2(E1));
   return{tx:`${nest}, ${S.iv.de?'tudo é feito de '+S.iv.de:'ninguém nunca trancou a porta'}. | ${lug}; M acenar; #brilho; !aberto\nAté o dia em que ${n?'chegaram '+(f?'as ':'os '):S.iv.um?'chegou '+(f?'uma ':'um '):'chegou '+(f?'a ':'o ')}${S.iv.v}. | V andar ~cheg; M assustar ~cheg; *tremor ~cheg; #grave ~cheg; !aberto\n`+me+'\n'+eco(x)+rab,tit:cap2(S.iv.v)+' na cidade',extra:[],v:(f?'a ':'o ')+sg.split(' ')[0],ov:f?'a':'o',k:'invasao'}}
  el.Rex='cachorro marrom';el.Nico='menino com cabelo preto e roupa cinza';if(!S.vil)el.V='vovô com barba';el.Menina='menina com vestido amarelo';return{tx:`${nest}, ${S.R}. | ${lug}; M apontar; #misterio; !aberto\n`+ds[0].join('\n')+'\n'+ds[1].map(l=>'°'+l).join('\n')+'\n'+me+'\n'+eco(T.f(c))+rab,tit:cap2(S.R).slice(0,56),extra:ds.slice(2,5).map(d=>[1,d.join('\n')]),v:S.vil?(S.vil.fem?'a ':'o ')+S.vil.w.toLowerCase():'um velho',ov:'o',k:S.tr}}
 return null}
// o que a pessoa pediu e não apareceu na história
const VAZIAS=/^(amizade|entre|enfrent\w*|derrot\w*|atac\w*|luta\w*|salv\w*|desafi\w*|conhec\w*|consegu\w*|imagine|tocando|acha|achou|perdeu|encontr\w+|heroi|protagonista|crianc\w+|descobr\w+|feit[ao]|invadid[ao]|invad\w+|roub\w+|procur\w+|quer\w*|braco|meio|tempo|hora|dona|menin[oa]|garot[oa]|historia|video|animacao|gere|gerar|gera|crie|criar|cria|faca|fazer|quero|onde|numa|nesta|neste|essa|esse|este|esta|para|como|sobre|pelo|pela|mais|muito|muita|todo|toda|todos|todas|mundo|cidade|pessoas?|quando|quem|depois|entao|porem|tambem|cada|dela|dele|elas?|eles?|super|poder\w*|ganha\w*|recebe\w*|uma?s?|seja|sera|final|feliz|triste|minutos?|estilo|blocos|palito|pessoa|gostaria|favor|conte|conta|teria|tenha|assim|dessa|desse|nessa|nesse|isso|aquele|aquela|lugar|vida|coisa|dentro|fazer|fazem|estao|esta|sendo|foram|aonde|humor|terror|comedia|aventura|curta|engracada?|assustadora?|vila|escola|reino|nasce\w*|narrad\w+|reviravolta|existe\w*|diferentes?|proibid\w+|ninguem|pode\w*|nunca|sempre)$/;
function faltouN(txt){const u=[...new Set(txt.replace(/[^\p{L}\s-]/gu,' ').split(/\s+/).filter(w=>w.length>3&&!VAZIAS.test(sa(w))))],n=sa(P.cenas.map(c=>c.eventos[0].texto).join(' ')+' '+P.personagens.map(p=>p.nome+' '+(p.bicho||'')).join(' ')+' '+P.cenas.map(c=>nomeLugar(c.origem||{})).join(' ')+' '+P.titulo);return u.filter(w=>{const r=sa(w);return!n.includes(r.slice(0,Math.max(4,r.length-3)))}).slice(0,6)}
