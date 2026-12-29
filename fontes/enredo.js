// ===== ENREDO: lê o pedido, planta objetos e detalhes e cobra lá na frente =====
OP.detalhe=['nenhum','cicatriz','estrela','curativo','cachecol','medalha','mecha branca','sapatos trocados','luva'];RO.detalhe='Detalhe marcante';PADRAO.detalhe='nenhum';PADRAO.corDetalhe='#e0303c';
function comSemente(s,f){const o=Math.random;let a=s>>>0||1;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=o}}
// ---- objetos: plantar, falhar, pagar ----

const OBJ={
'guarda-chuva':{m:'guarda-chuva fechado',n:'guarda-chuva',g:'m',q:'que nunca abre',pl:`[Eu ando|{H} anda] com um guarda-chuva que nunca abre. | =H mao guarda-chuva fechado; H mostrarobj guarda-chuva fechado; !medio H
Na hora certa, ele abre, dizia [a minha|a] avó. | Vó apontar ~certa; H ombros`,fa:`Aí começou a chover, e o guarda-chuva não abriu. | @= chuva; H facepalm ~abriu; !medio H
[Eu cheguei|{H} chegou] em casa pingando. | H frio ~pingando; #gota`,
 parar:`Foi quando o guarda-chuva se mexeu. | H assustar ~mexeu; !close H
E abriu, pela primeira vez na vida. | =H mao guarda-chuva; H mostrarobj guarda-chuva ~abriu; *ventania; *luzdivina H ~abriu; #whoosh ~abriu; !medio H
O vento que saiu dali jogou {v} para trás. | V cair ~trás; *tornado V ~vento; !aberto`,abrir:`A ponta do guarda-chuva era fina demais para ser só uma ponta. | H mostrarobj guarda-chuva fechado ~ponta; !close H
[Eu encaixei|{Ela} encaixou] na fechadura. | H empurrar ~fechadura; +porta; #ding ~fechadura
Abriu. | *luzdivina H; +porta; H assustar`,achar:`[Eu forcei|{H} forçou] o guarda-chuva, e ele abriu ao contrário. | =H mao guarda-chuva; H mostrarobj guarda-chuva ~abriu; #pop ~contrário; !medio H
Por dentro do pano, tinha um mapa desenhado. | H procurar ~mapa; *ideia H ~mapa; !close H`,ec:`O guarda-chuva nunca mais abriu. Não precisou. | =H mao guarda-chuva fechado; H mostrarobj guarda-chuva fechado; !medio H`},
'relogio':{m:'relogio',n:'relógio',g:'m',q:'parado às três e trinta e três',pl:`[Eu carrego|{H} carrega] um relógio parado às três e trinta e três. | H mostrarobj relogio ~relógio; #relogio ~parado; !medio H
Todo mundo [me|] pergunta por que não [jogo|joga] fora. | M ombros; !aberto`,fa:`[Eu levei|{H} levou] o relógio para consertar. | @comercio; H andar ~lev; +relogio
O relojoeiro devolveu na hora. | Relojoeiro negar ~devolveu; H ombros
Ele não está quebrado, falou. Está esperando. | Relojoeiro sussurrar ~esperando; #misterio; !close Relojoeiro`,
 parar:`Lá no alto, o sino bateu três e trinta e três. | #sino ~sino; H assustar ~trinta; !close H
O relógio voltou a andar. | H mostrarobj relogio ~andar; #relogio ~andar; *luzdivina H ~andar
E todo o resto parou. | V parado ~parou; *gelo V ~parou; #erro ~parou; !aberto`,abrir:`A porta tinha um buraco redondo, do tamanho de um relógio. | +porta; H apontar ~redondo; !medio H
[Eu encaixei|{H} encaixou]. | H empurrar ~encaix; +relogio; #ding
Os ponteiros giraram ao contrário, e a porta abriu. | +porta; *magico H ~giraram; H assustar ~abriu`,achar:`No verso do relógio tinha uma data riscada bem fininha. | H mostrarobj relogio ~verso; !close H
Era a data de hoje. | H assustar ~hoje; *exclamacao H ~hoje; #tadum ~hoje`,ec:`Hoje o relógio anda. Só atrasa quando [eu rio|{H} ri]. | H mostrarobj relogio; H rir ~atrasa; !medio H`},
'chave':{m:'chave',n:'chave',g:'f',q:'que não abre nada',pl:`[Eu tenho|{H} tem] uma chave que não abre nada. | H mostrarobj chave ~chave; #ding ~chave; !medio H
[Eu já testei|{Ela} já testou] em quarenta e duas portas. | H empurrar ~portas; +porta`,fa:`[Eu testei|{H} testou] a chave até no cadeado do vizinho. | @cidade; H empurrar ~cadeado; +porta
O vizinho não gostou. | Vizinho bravo ~gostou; H sair ~gostou`,
 parar:`Aí [eu vi|{H} viu] uma coisa brilhando no peito {dv}. | H apontar ~brilhando; *luzdivina V ~brilhando; !aberto
Era uma fechadura. | V parado; !close V; #misterio
[Eu girei|{H} girou] a chave bem devagar. | H empurrar V ~chave; *magico V ~devagar; #ding ~devagar
E {v} ficou em silêncio, como quem descansa. | V sentar ~silêncio; !medio V`,abrir:`A quadragésima terceira porta era essa. | +porta; H assustar ~essa; !medio H
A chave entrou macia, como se morasse ali. | H empurrar ~entrou; +porta; *luzdivina H ~macia; #ding ~macia`,achar:`A chave esquentou no bolso. | H assustar ~esquentou; *magico H ~esquentou; !close H
Quanto mais perto, mais quente. | H andar ~perto; *aura H ~quente`,ec:`A chave [eu guardei|{ela} guardou]. Vai que aparece outra porta. | H mostrarobj chave ~guard; !medio H`},
'apito':{m:'flauta',n:'apito',g:'m',q:'que não faz som',pl:`[Eu achei|{H} achou] um apito que não faz som nenhum. | H tocarflauta ~apito; H ombros; !medio H
Só o cachorro da rua vira a cabeça. | Cachorro procurar ~cachorro; *interrogacao Cachorro ~cabeça; !medio Cachorro`,fa:`[Eu soprei|{H} soprou] o apito com toda a força. | H tocarflauta ~sopr; !close H
Nada. | H ombros; #grilosilencio; !medio H
Só o mesmo cachorro, agora com um amigo. | Cachorro abanar ~cachorro; Gato sentar ~amigo; !aberto`,
 parar:`[Eu soprei|{H} soprou] o apito sem esperar nada. | H tocarflauta ~sopr; !close H
O chão começou a tremer com quatrocentas patas. | *tremor ~tremer; H assustar ~patas; !aberto
Todos os cachorros da região vieram ao mesmo tempo. | Cachorro investida ~cachorros; Lobo investida ~vieram; V assustar ~vieram; #latido ~cachorros; !aberto
E {v} descobriu que tinha alergia. | V espirrar ~alergia; !medio V`,abrir:`[Eu soprei|{H} soprou] o apito na frente da parede. | H tocarflauta ~sopr; !medio H
A parede rachou bem no meio, como vidro. | *rachadura H ~rachou; #vidro ~rachou; H assustar ~vidro`,achar:`[Eu soprei|{H} soprou] o apito para o escuro. | H tocarflauta ~sopr; !close H
E, dessa vez, alguém apitou de volta. | H assustar ~volta; *notas H ~volta; *exclamacao H ~volta`,ec:`O cachorro da rua agora mora [comigo|com {H}]. E os outros também. | Cachorro abanar ~mora; H abracar Cachorro ~mora; !aberto`},
'lanterna':{m:'lanterna',n:'lanterna',g:'f',q:'que mostra as coisas como elas são',pl:`[Eu herdei|{H} herdou] uma lanterna que pisca quando alguém mente. | H mostrarobj lanterna ~lanterna; *flash ~pisca; !medio H
No Natal, ela não para de piscar. | H rir ~Natal; *flash ~piscar; +pinheiro`,fa:`[Eu apontei|{H} apontou] a lanterna para o próprio espelho. | @quarto noite; H mostrarobj lanterna; +espelho
Ela piscou. | *flash ~piscou; H assustar ~piscou; !close H
[Eu preferi|{Ela} preferiu] não pensar nisso. | H facepalm; !medio H`,
 parar:`[Eu apontei|{H} apontou] a lanterna bem para o rosto {dv}. | H mostrarobj lanterna ~lanterna; *luzdivina V ~rosto; !aberto
A luz mostrou o que ninguém via. | V assustar ~luz; !close V
Por dentro, {v} era pequeno e estava com medo. | V encolher ~pequeno; V chorar ~medo; !medio V`,abrir:`A lanterna mostrou uma porta onde só tinha parede. | H mostrarobj lanterna ~lanterna; +porta; *luzdivina ~porta
[Eu entrei|{H} entrou] antes que ela apagasse. | H correr ~entr; +porta; #porta ~apagasse`,achar:`[Eu acendi|{H} acendeu] a lanterna, e o chão se encheu de pegadas. | H mostrarobj lanterna ~acend; *luzdivina H ~chão; !medio H
Pegadas que ninguém mais via. | H procurar ~pegadas; !close H`,ec:`A lanterna não pisca mais quando [eu digo|{H} diz] que está tudo bem. | H joia; !medio H`},
'livro':{m:'livro',n:'livro',g:'m',q:'com a última página colada',pl:`[Eu leio|{H} lê] sempre o mesmo livro. | H ler ~livro; !medio H
A última página é colada, e ninguém sabe o final. | H empurrar ~colada; H ombros ~final; !close H`,fa:`[Eu tentei|{H} tentou] descolar a página com vapor de chá. | @cozinha; H cozinhar ~vapor; *fumaca H ~vapor
O livro espirrou. | H assustar ~espirrou; *poeira H ~espirrou; #espirro ~espirrou`,
 parar:`O livro abriu sozinho na última página. | H ler ~abriu; *luzdivina H ~abriu; !medio H
Estava escrito o nome verdadeiro {dv}. | H assustar ~nome; !close H
[Eu li|{H} leu] em voz alta, e {v} parou no lugar. | H chamar ~alta; V parado ~parou; *magico V ~parou; !aberto`,abrir:`A página descolou, e tinha uma porta desenhada nela. | H ler ~descolou; *magico H ~porta; !close H
[Eu encostei|{H} encostou] o dedo, e o desenho abriu. | H empurrar ~dedo; +porta; *portalmagico H ~abriu`,achar:`[Eu abri|{H} abriu] o livro, e a história contava exatamente aquele dia. | H ler ~história; H assustar ~aquele; !medio H
Era só seguir o parágrafo. | H apontar ~seguir; *ideia H`,ec:`A última página agora tem um final. E está em branco a primeira do próximo. | H ler; !medio H`},
'lapis':{m:'lápis',n:'lápis',g:'m',q:'bem pequenininho',pl:`[Eu uso|{H} usa] o mesmo lápis desde pequen[o|{o}]. | H escrever ~lápis; !medio H
Só sobrou um toquinho, e ele é teimoso. | H mostrarobj lápis ~toquinho; !close H`,fa:`[Eu desenhei|{H} desenhou] um gato na parede. | H escrever ~desenh; !medio H
De manhã, o desenho não estava mais lá. | @= manhã; H procurar ~desenho; *interrogacao H ~lá
E tinha um gato na cozinha. | @cozinha; Gato sentar ~gato; H assustar ~gato; #miau ~gato`,
 parar:`[Eu desenhei|{H} desenhou] um círculo no chão, em volta {dv}. | H escrever ~círculo; V ombros ~volta; !aberto
O círculo virou um buraco. | *rachadura V ~buraco; V cair ~buraco; #tadum ~buraco
O toquinho do lápis acabou bem na hora. | H mostrarobj lápis ~acabou; !close H`,abrir:`Não tinha porta. Então [eu desenhei|{H} desenhou] uma. | H escrever ~desenh; +porta; *magico ~uma
A maçaneta ficou torta, mas girou. | H empurrar ~girou; +porta; #porta ~girou`,achar:`O lápis começou a riscar sozinho. | H escrever ~riscar; *magico H ~sozinho; !close H
Era um mapa. | H apontar ~mapa; *ideia H ~mapa; !medio H`,ec:`[Eu ganhei|{H} ganhou] um lápis novo. Ainda não [tive|teve] coragem de apontar. | H mostrarobj lápis; H ombros; !medio H`},
'espelho':{m:'espelho',n:'espelho',g:'m',q:'com o reflexo atrasado',pl:`[Eu tenho|{H} tem] um espelhinho com defeito. | H mostrarobj espelho ~espelhinho; +espelho; !medio H
O reflexo chega sempre um segundo atrasado. | H acenar ~reflexo; +espelho; #misterio ~atrasado`,fa:`[Eu pisquei|{H} piscou] para o espelho. | H joia ~pis; +espelho
O reflexo piscou primeiro. | H assustar ~primeiro; +espelho; *exclamacao H ~primeiro`,
 parar:`[Eu levantei|{H} levantou] o espelho na frente {dv}. | H mostrarobj espelho ~espelho; V parado; !aberto
Fazia anos que {v} não via o próprio rosto. | V assustar ~rosto; !close V
E lembrou de quem era. | V chorar ~lembrou; *luzdivina V ~era; !medio V`,abrir:`No espelho, a parede tinha uma porta. | +espelho; H apontar ~porta; !medio H
[Eu andei|{H} andou] de costas, olhando só o reflexo. | H moonwalk ~costas; +espelho
E [atravessei|atravessou]. | H andar; *portalmagico H; #whoosh`,achar:`O reflexo parou de imitar e apontou para a esquerda. | H apontar ~apontou; +espelho; *exclamacao H ~esquerda
[Eu fui|{H} foi] pela esquerda. | H andar; !medio H`,ec:`O reflexo ainda atrasa. Mas agora ele sorri antes. | H rir; +espelho; !medio H`},
'pastel':{m:'pastel',n:'pastel',g:'m',q:'guardado para uma emergência',pl:`[Eu guardo|{H} guarda] um pastel no bolso para emergências. | H mostrarobj pastel ~pastel; !medio H
É de queijo. E é de terça-feira. | H vergonha ~terça; !close H`,fa:`[Eu tive|{H} teve] fome e quase [comi|comeu] o pastel. | H comer ~fome; !close H
Não era emergência ainda. | H negar ~emergência; H guardar; !medio H`,
 parar:`A barriga {dv} roncou. | V assustar ~roncou; *tremor ~roncou; #grave ~roncou; !aberto
Então era isso. | *ideia H; H joia; !close H
[Eu tirei|{H} tirou] o pastel do bolso. | H mostrarobj pastel ~pastel; #misterio; !medio H
{Vc} comeu, e chorou de alegria. | V comer ~comeu; V chorar ~chorou; *coracoes V ~alegria; !medio V`,abrir:`O guarda da porta não aceitava dinheiro. | Porteiro negar ~aceitava; H ombros; +porta
Aceitava pastel. | Porteiro comer ~pastel; H comemorar ~pastel; #ding ~pastel`,achar:`O pastel vinha esfarelando desde cedo. | H assustar ~esfarelando; !medio H
Era só seguir a trilha de farelo. | H procurar ~trilha; *ideia H ~farelo`,ec:`Hoje [eu ando|{H} anda] com dois pastéis. | H mostrarobj pastel; H joia; !medio H`},
'flor':{m:'flor',n:'flor',g:'f',q:'que nunca murcha',pl:`[Eu cuido|{H} cuida] de uma flor que nunca murcha. | H mostrarobj flor ~flor; =H mao flor; !medio H
Ela inclina para o lado de quem está triste. | H procurar ~inclina; M chorar ~triste; !aberto`,fa:`A flor passou o dia inteiro inclinada para [mim|{H}]. | H mostrarobj flor; !close H
[Eu fingi|{Ela} fingiu] que não [vi|viu]. | H ombros ~fing; !medio H`,
 parar:`A flor se inclinou para {v}. | H mostrarobj flor ~inclinou; V parado; !aberto
[Eu entreguei|{H} entregou]. | H mostrarobj flor; V assustar; !medio V
Ninguém nunca tinha dado nada para {v}. | V chorar ~nada; *petalas V ~dado; *coracoes V ~nada; !medio V`,abrir:`A flor soltou uma pétala, e a pétala entrou na fechadura. | H mostrarobj flor ~pétala; +porta; *petalas ~pétala
A porta floresceu. | +porta; *magico ~floresceu; #ding ~floresceu; H assustar`,achar:`A flor virou de repente para a esquerda. | H mostrarobj flor ~virou; *exclamacao H ~esquerda
Alguém estava triste ali perto. | H procurar ~triste; #misterio; !close H`,ec:`A flor murchou no dia seguinte. E nasceram trinta. | +girassol; H comemorar ~trinta; *petalas ~nasceram`}};
function objLivre(nome,g,vis){const a=g==='f',o=a?'a':'o';return{m:vis||'coração',n:nome,g,q:'que ninguém entende',livre:1,pl:`[Eu levo|{H} leva] ${a?'uma':'um'} ${nome} para todo lado. | H mostrarobj ${vis||'coração'}; !medio H
Ninguém entende para que serve. Nem [eu|{ela}]. | H ombros ~serve; !close H`,fa:`[Eu tentei|{H} tentou] usar ${o} ${nome}, e não aconteceu nada. | H mostrarobj ${vis||'coração'} ~usar; #grilosilencio ~nada; !medio H
Ou pareceu que não. | *magico H ~pareceu; H facepalm; !close H`,parar:`Aí [eu lembrei|{H} lembrou] d${o} ${nome}. | H pensar ~lembr; *ideia H ~lembr; !close H
[Eu levantei|{Ela} levantou] bem alto, na frente {dv}. | H mostrarobj ${vis||'coração'} ~alto; *luzdivina H ~alto; V assustar ~frente; !aberto
{Vc} reconheceu aquilo, e parou. | V parado ~parou; *magico V ~reconheceu; !medio V`,abrir:`${a?'A':'O'} ${nome} encaixava certinho na porta. | H mostrarobj ${vis||'coração'} ~encaixava; +porta; #ding ~certinho
Sempre foi para isso. | +porta; *luzdivina H; H assustar`,achar:`${a?'A':'O'} ${nome} começou a brilhar. | H mostrarobj ${vis||'coração'} ~brilhar; *aura H ~brilhar; !medio H
E brilhava mais para um lado. | H apontar ~lado; !close H`,ec:`${a?'A':'O'} ${nome} continua [comigo|com {H}]. Agora [eu sei|{ela} sabe] para que serve. | H mostrarobj ${vis||'coração'}; !medio H`}}
// ---- detalhes de aparência: plantar, ajudar, revelar ----
const DET={
cicatriz:{n:'cicatriz',a:'uma cicatriz no rosto',m:'a mesma cicatriz',pl:`[Eu tenho|{H} tem] uma cicatriz que coça quando vai dar problema. | !detalhe H; H vergonha ~coça; #misterio ~cicatriz`,ut:`A cicatriz começou a coçar. | H assustar ~coçar; !detalhe H; #coracao ~coçar
[Eu abaixei|{H} abaixou] bem na hora. | H agachar ~abaix; *velocidade ~hora; #whoosh ~hora`,o:'Ela só tinha coçado assim uma vez.'},
estrela:{n:'estrela',a:'uma marca de estrela na bochecha',m:'a mesma estrela na bochecha',pl:`[Eu nasci|{H} nasceu] com uma estrela na bochecha. | !detalhe H; H apontar ~estrela; #brilho ~estrela`,ut:`Estava escuro demais para ver qualquer coisa. | *trevas ~escuro; H procurar
A estrela na bochecha acendeu. | *luzdivina H ~acendeu; !close H; #brilho ~acendeu`,o:'Diziam que era só uma mancha.'},
curativo:{n:'curativo',a:'um curativo na bochecha',m:'o mesmo curativo',pl:`[Eu uso|{H} usa] um curativo que [a minha|a] mãe proibiu de tirar. | !detalhe H; H negar ~tirar; Mãe apontar ~proibiu`,ut:`O curativo soltou uma pontinha, e saiu luz de baixo. | !detalhe H; *luzdivina H ~luz; H assustar ~luz
[Eu colei|{H} colou] de volta, rápido. | H vergonha ~rápido; !close H`,o:'Embaixo dele, nunca teve machucado.'},
cachecol:{n:'cachecol',a:'um cachecol vermelho',m:'o mesmo cachecol',pl:`[Eu uso|{H} usa] cachecol até no verão. | !close H; H calor ~verão; *gota H ~verão`,ut:`Faltavam dois metros para alcançar. | H escalar ~alcançar; !medio H
O cachecol tinha exatamente dois metros. | H joia ~dois; *ideia H ~cachecol; #ding ~metros; !close H`,o:'Foi a última coisa que deixaram na porta.'},
medalha:{n:'medalha',a:'metade de uma medalha no pescoço',m:'a outra metade da medalha',pl:`[Eu tenho|{H} tem] metade de uma medalha no pescoço. | !close H; H apontar ~metade; #ding ~medalha
A outra metade, ninguém sabe. | H ombros ~sabe; !medio H`,ut:`A medalha puxou para a frente, sozinha. | !close H; H cambalear ~puxou; *magico H ~sozinha
Como se procurasse alguém. | H procurar ~alguém; !medio H`,o:'O corte dela nunca enferrujou.'},
'mecha branca':{n:'mecha branca',a:'uma mecha branca no cabelo',m:'a mesma mecha branca',pl:`[Eu tenho|{H} tem] uma mecha branca desde os cinco anos. | !close H; H ombros ~mecha
Foi o dia em que [eu vi|{ela} viu] uma coisa e [esqueci|esqueceu]. | H pensar ~esquec; #misterio ~coisa; !detalhe H`,ut:`De repente, [eu lembrei|{H} lembrou] do dia da mecha branca. | *flash ~lembr; H assustar ~lembr; !close H
[Eu já tinha|{Ela} já tinha] estado ali. | H procurar ~ali; #tadum ~ali; !medio H`,o:'O cabelo lembrava do que a cabeça esqueceu.'},
'sapatos trocados':{n:'sapato de cada cor',a:'um sapato de cada cor',m:'um sapato de cada cor',pl:`[Eu uso|{H} usa] um sapato de cada cor. | !medio H; H apontar ~sapato
O outro par ficou com alguém. | H ombros ~alguém; #misterio ~alguém`,ut:`[Eu me perdi|{H} se perdeu], e olh[ei|ou] para o chão. | H procurar ~chão; !medio H
Uma pegada azul, uma pegada vermelha. Era só voltar por elas. | H apontar ~pegada; *ideia H ~voltar`,o:'Ninguém usa sapato assim por acaso.'},
luva:{n:'luva',a:'uma luva em uma mão só',m:'a outra luva',pl:`[Eu uso|{H} usa] luva em uma mão só. | !medio H; H mostrarobj ~luva
Quando perguntam, [eu mudo|{ela} muda] de assunto. | Guto apontar ~perguntam; H andar ~assunto`,ut:`A luva esquentou, e [eu tirei|{H} tirou] por um segundo. | H assustar ~esquentou; *aura H ~tir; !close H
A mão brilhava. [Eu coloquei|{Ela} colocou] a luva de volta. | *luzdivina H ~brilhava; H vergonha ~volta; !medio H`,o:'O par dela sumiu no mesmo dia que uma pessoa.'}};
const DETR=[[/cicatriz/,'cicatriz'],[/\bmarca\b|mancha|estrela no? (rosto|bochecha|testa)|sinal no rosto/,'estrela'],[/curativo|band-?aid/,'curativo'],[/cachecol|lenco/,'cachecol'],[/medalh|colar|cordao|pingente|amuleto|broche/,'medalha'],[/mecha|cabelo (branco|metade)/,'mecha branca'],[/sapatos? (trocad|diferent|de cada)|tenis (trocad|diferent)|meias? (trocad|diferent)/,'sapatos trocados'],[/\bluvas?\b/,'luva']];
// ---- verbos ----
const IRRV={rir:['ri','riu','ri'],sorrir:['sorri','sorriu','sorri'],dormir:['dorme','dormiu','dormi'],mentir:['mente','mentiu','menti'],sair:['sai','saiu','saí'],cair:['cai','caiu','caí'],dizer:['diz','disse','disse'],fazer:['faz','fez','fiz'],ver:['vê','viu','vi'],ir:['vai','foi','fui'],ser:['é','foi','fui'],ter:['tem','teve','tive'],dar:['dá','deu','dei'],trazer:['traz','trouxe','trouxe'],ouvir:['ouve','ouviu','ouvi'],pedir:['pede','pediu','pedi'],sentir:['sente','sentiu','senti'],perder:['perde','perdeu','perdi'],vir:['vem','veio','vim'],saber:['sabe','soube','soube'],poder:['pode','pôde','pude'],querer:['quer','quis','quis'],ler:['lê','leu','li'],sumir:['some','sumiu','sumi'],fugir:['foge','fugiu','fugi'],subir:['sobe','subiu','subi'],usar:['usa','usou','usei'],repetir:['repete','repetiu','repeti'],vestir:['veste','vestiu','vesti'],tossir:['tosse','tossiu','tossi'],olhar:['olha','olhou','olhei']};
function conj(v){v=v.toLowerCase();if(IRRV[v])return{inf:v,p:IRRV[v][0],pt:IRRV[v][1],e:IRRV[v][2]};const r=v.slice(0,-2),f=v.slice(-2);if(f==='ar')return{inf:v,p:r+'a',pt:r+'ou',e:/c$/.test(r)?r.slice(0,-1)+'quei':/g$/.test(r)?r+'uei':/ç$/.test(r)?r.slice(0,-1)+'cei':r+'ei'};if(f==='er')return{inf:v,p:r+'e',pt:r+'eu',e:r+'i'};return{inf:v,p:r+'e',pt:r+'iu',e:r+'i'}}
const INFS='virar sumir encolher crescer perder ganhar esquecer flutuar explodir envelhecer voltar ficar congelar rir chorar cantar dormir mentir falar comer beber correr andar olhar gritar sonhar espirrar dançar pular brincar jogar ler escrever cair sair trocar mudar acordar aparecer desaparecer brilhar tocar abraçar beijar'.split(' ');
const PRESV=Object.fromEntries(INFS.map(v=>[sa(conj(v).p),v]));
const infDe=w=>{const s=sa(w);return PRESV[s]||(/(ar|er|ir)$/.test(s)&&s.length>3?w.toLowerCase():null)};
const passado=f=>{const[a,...b]=f.trim().split(/\s+/),v=infDe(a);return v&&v!==a?conj(v).pt+(b.length?' '+b.join(' '):''):null};
const CAST=[{p:'vira estátua',pt:'virou estátua',fx:X=>`${X} parado; *gelo ${X}`},{p:'some',pt:'sumiu',fx:X=>`${X} assustar; *teletransporte ${X}`},{p:'encolhe',pt:'encolheu',fx:X=>`${X} encolher; #descida`},{p:'sai flutuando',pt:'saiu flutuando',fx:X=>`${X} levitar; *magico ${X}`},{p:'esquece o próprio nome',pt:'esqueceu o próprio nome',fx:X=>`${X} ombros; *interrogacao ${X}`}];
// ---- a regra da cidade ----
function leRegra(R){const t=sa(R),r={R,tipo:'livre'};let m;if((m=R.match(/(?:proibid[oa]|ningu[eé]m (?:pode|consegue|podia)|n[aã]o (?:se )?(?:pode|podem))\s+([a-zà-ÿ]+)\b(.*)$/i))&&/(ar|er|ir|or)$/i.test(m[1])){const[c1,...rs]=m[2].split(/,|\bsen[aã]o\b|\bou\b(?= (?:vira|some))/i);r.tipo='proibido';r.v=conj(m[1]);r.c=c1.trimEnd();const k=rs.join(' ').trim().replace(/^(quem \S+|sen[aã]o|ou|e)\s+/i,'');if(k&&passado(k))r.k={p:k,pt:passado(k)}}
 else if(m=R.match(/^(?:todo mundo que |quem )([a-zà-ÿ]+)(.*?),?\s+((?:vira|some|encolhe|cresce|perde|ganha|esquece|flutua|explode|envelhece|volta|fica|congela|troca|muda|desaparece|brilha|aparece|vai|sai|cai|acorda)\b.*)$/i)){const v=infDe(m[1]);if(v){r.tipo='quem';r.v=conj(v);r.c=m[2].trimEnd();r.k={p:m[3],pt:passado(m[3])||m[3]}}}
 else if(m=R.match(/(?:todo mundo|todos|cada (?:pessoa|um|morador)|as pessoas|todo morador)\s+(?:tem|t[eê]m|nasce com|nascem com|ganha|ganham|carrega|usa|recebe)\s+((?:um|uma)\s+)?(.+)$/i)){r.tipo='tem';r.g=/^uma/i.test(m[1]||'')||!m[1]&&/a$/.test(sa(m[2]).split(' ')[0])?'f':'m';r.x=m[2].split(/,| que | em cima| na | no | aos | quando /i)[0].trim()}
 else if(/\b(toda? (noite|manha|sexta|dia|segunda|vez|ano)|quando|de noite|a noite|as \w+ horas|depois das|antes das)\b/.test(t))r.tipo='evento';
 if(['proibido','quem'].includes(r.tipo)){if(!r.k)r.k=sorte(CAST);if(!r.k.fx){const s=sa(r.k.p),fx=/pedra|estatua|gelo|congel/.test(s)?X=>`${X} parado; *gelo ${X}`:/some|desaparec/.test(s)?X=>`${X} assustar; *teletransporte ${X}`:/encolh|pequen|crianca/.test(s)?X=>`${X} encolher`:/cresc|gigant/.test(s)?X=>`${X} crescer; *tremor`:/flutu|voa/.test(s)?X=>`${X} levitar; *magico ${X}`:/explod/.test(s)?X=>`${X} cair; *explosao ${X}`:X=>`${X} assustar; *magico ${X}`;r.k={...r.k,fx}}r.a=acaoDe(r.v.inf)||null}return r}
const act=(X,r)=>r.a?`${X} ${r.a}`:`${X} vergonha`;
function demos(r){const l=[];if(['proibido','quem'].includes(r.tipo)){const f=r.v.pt+r.c,K=cap2(r.k.pt);l.push(
 [`O padeiro ${f} de manhã. | @comercio; ${act('Padeiro',r)}; !medio Padeiro`,`${K}. | ${r.k.fx('Padeiro')}; !medio Padeiro; #erro`,`O pão queimou, mas ninguém reclamou. | *fumaca Padeiro ~queimou; +balcao; M ombros; !aberto`],
 [`O carteiro ${f} no meio da rua. | @cidade; ${act('Carteiro',r)}; !medio Carteiro`,`${K}, com a carta na mão. | ${r.k.fx('Carteiro')}; !close Carteiro`,`A carta era para mim. | H procurar ~mim; #misterio`],
 [`A Dona Rosa ${f} dormindo. | @quarto noite; Dona Rosa dormir; +cama`,`Não adiantou explicar que era sonho. | Dona Rosa negar ~explicar; ${r.k.fx('Dona Rosa')}; !medio Dona Rosa`],
 [`O Tião ${f} para ganhar uma aposta. | @praça; Tião comemorar ~aposta; !medio Tião`,`Ganhou dez reais. | Tião comemorar; *dinheiro Tião`,`E ${r.k.pt}. | ${r.k.fx('Tião')}; #trombone`],
 [`Existe um guarda só para isso. | Guarda bracoscruzados; !medio Guarda`,`Ele também ${f}, uma vez. | ${act('Guarda',r)}; !close Guarda`,`Ficou de férias para sempre. | ${r.k.fx('Guarda')}; !aberto`],
 [`O prefeito fez um curso para não ${r.v.inf}${r.c}. | @escritório; Prefeito ler; !medio Prefeito`,`Durou quinze minutos. | #grilosilencio; ${act('Prefeito',r)}`,`O vice assumiu na mesma tarde. | Vice acenar; *confete; !medio Vice`])}
 else if(r.tipo==='tem'){const d=r.g==='f'?'a dela':'o dele',D=r.g==='f'?'A dele':'O dele',dl=r.g==='f'?'a':'o';l.push([`O Seu Zé usa ${r.g==='f'?'a':'o'} dele para abrir coco. | @praia; Seu Zé golpear ~abrir; !medio Seu Zé`,`Ninguém teve coragem de reclamar. | M ombros; !aberto`],[`A Dona Rosa colocou ${dl} dela para alugar. | @comercio; Dona Rosa chamar ~alugar; +placa`,`Tem fila até quinta. | M andar; !aberto`],[`O Guto já perdeu ${dl} dele duas vezes. | Guto procurar ~perdeu; !medio Guto`,`Na segunda, ${r.g==='f'?'a':'o'} dele não quis voltar. | Guto chorar ~voltar; #triste`],[`O prefeito tem ${r.g==='f'?'a maior':'o maior'} da cidade. | @praça; Prefeito cintura ~maior; +trofeu`,`Ele mesmo mediu. | Prefeito joia; !close Prefeito`],[`A minha professora esconde ${dl} dela embaixo do cabelo. | @escola; Professora vergonha ~esconde; !medio Professora`,`Todo mundo sabe. Ninguém fala. | M silencio; !aberto`])}
 else if(r.tipo==='evento')l.push([`O Seu Zé se amarra na cama. | @quarto noite; Seu Zé dormir; +cama`,`Com três nós. Um para cada vizinho que já sumiu. | Seu Zé assustar ~sumiu; #misterio ~sumiu`],[`A Dona Rosa vende ingresso para assistir da varanda. | @cidade noite; Dona Rosa chamar ~ingresso; M sentar; !aberto`,`Pipoca à parte. | Dona Rosa joia; *dinheiro Dona Rosa`],[`O prefeito diz que é o vento. | @praça; Prefeito negar ~vento; *ventania ~vento`,`Todo dia, ele fala isso de capacete. | Prefeito joia; =Prefeito chapeu capacete; !close Prefeito`],[`O carteiro só trabalha até a hora certa. | @cidade; Carteiro correr ~hora; #subida ~certa`,`Depois disso, a carta entrega ele. | Carteiro voar ~entrega; *magico Carteiro`]);
 else l.push([`O prefeito dá o exemplo todo dia. | @praça; Prefeito acenar; M aplaudir ~exemplo; !aberto`,`Ninguém pediu. | M bracoscruzados; !aberto`],[`A Dona Rosa dá um curso para quem vem de fora. | @escola; Dona Rosa apontar; !medio Dona Rosa`,`Ela foi reprovada duas vezes. | Dona Rosa vergonha ~reprovada; #trombone`],[`O Tião foi reclamar na prefeitura. | @escritório; Tião bravo ~reclamar; !medio Tião`,`A prefeitura estava igual. | Prefeito ombros ~igual; Tião facepalm; !aberto`],[`Os turistas acham que é brincadeira. | @cidade; Turista fotografar; !medio Turista`,`No segundo dia, eles viram moradores. | Turista acenar; *magico Turista ~moradores`]);
 return embar(l)}
function menosEu(r){return sorte(r.v?[[`Eu nunca ${r.v.e}${r.c}. | H negar ~nunca; !close H`,`Quase nunca. | H vergonha; !detalhe H`],[`Eu ${r.v.e}${r.c} uma vez. | ${act('H',r)}; !medio H`,`E não aconteceu nada. | H assustar ~nada; #grilosilencio ~nada; !close H`]]:r.tipo==='tem'?[[`Menos eu. | H negar; !close H`,`${r.g==='f'?'A minha':'O meu'} nunca chegou. | H chorar ~chegou; !medio H`],[`${r.g==='f'?'A minha':'O meu'} veio com defeito. | H facepalm ~defeito; !medio H`]]:[[`Menos eu. | H negar; !close H`,`Comigo, a regra passa reto. | H ombros ~reto; #whoosh ~reto`]])}
// ---- vilões de cidade ----
const GUARD=[{n:'o Cobrador',d:'executivo com chapéu e capa preta',f:'Ele cobra quem desobedece.'},{n:'o Vigia',d:'robô gigante',f:'Ele nunca dorme.'},{n:'o Homem do Sino',d:'vampiro com chapéu',f:'Quando o sino toca, ele já chegou.'},{n:'o Guardião',d:'cavaleiro gigante com capa vermelha',f:'Ninguém nunca viu o rosto dele.'}];
// ---- enredos "Nesta cidade" (primeira pessoa) ----
const TRAMAS={
espelho:{t:'O rosto embaixo do chapéu',hum:1,f:c=>`Toda noite, {v} confere a regra. | @cidade noite; V andar ~confere; #misterio; !medio V
{vf} | V parado; !close V
Ontem, ele parou na frente da minha casa. | V parado ~parou; #toctoc ~casa; H assustar ~casa; !aberto
Não bateu. Só deixou um bilhete. | @sala noite; H ler ~bilhete; !medio H
Estava escrito: falta você. | H assustar ~você; *exclamacao H ~você; !close H
${c.O.fa}
###
À meia-noite, ele voltou. | @cidade noite; V andar ~volt; #sino ~meia; !medio V
Eu corri até onde a rua acaba. | H correr ~corri; V andar; !aberto
${c.D.ut}
Mas não tinha mais para onde ir. | H assustar ~onde; V parado; #coracao; !aberto
${c.O.parar}
O chapéu dele rolou no chão. | =V chapeu nenhum; V levantar ~chapéu; !medio V
E embaixo, tinha ${c.D.m}. | =V detalhe ${c.dk}; V parado; !detalhe V; *exclamacao H; #tadum
${c.D.o} | H pensar; !close H
Ele era eu, vinte anos mais velho. | V parado; H assustar ~velho; !aberto
Eu inventei essa regra para te proteger, ele falou. | V ajoelhar ~proteger; !close V
Proteger de quê?, eu perguntei. | H chamar ~quê; !close H
Ele apontou para cima. | V apontar ~cima; H procurar ~cima; !aberto
${c.fim({feliz:`E dessa vez, a gente ficou lado a lado. | H guarda ~lado; V guarda ~lado; *aura H ~lado; !aberto
O que veio do céu olhou para os dois, e foi embora. | *luzdivina ~céu; H comemorar ~embora; V comemorar ~embora; !aberto`,triste:`Quando eu olhei de volta, ele não estava mais lá. | H procurar ~volta; #triste ~lá; !medio H
Só ficou o chapéu dele no chão. | =H chapeu chapéu; H ajoelhar ~chão; !close H`,virada:`O céu tinha uma rachadura. E alguém olhando por ela. | *trevas ~rachadura; H assustar ~alguém; *tremor ~olhando; !aberto`})}
${c.O.ec}
Hoje, toda noite, alguém confere a regra. | @cidade noite; =H chapeu chapéu; H andar ~confere; !medio H
Esse alguém sou eu. | H parado; !close H; #tadum`},
pedido:{t:'O pedido que a fonte ouviu errado',tag:'abrir',f:c=>`Todo mundo obedece, mas ninguém sabe quem inventou. | M ombros ~inventou; !aberto
Eu perguntei para a minha avó. | @sala; H chamar ~perguntei; Vó sentar
Ela derrubou a xícara. | Vó assustar ~derrubou; #vidro ~xícara; !close Vó
Foi um pedido, ela falou. Feito na fonte, por uma criança sozinha. | Vó sussurrar ~pedido; +fonte; @praça noite
A criança pediu para ninguém ir embora. | Criança rezar ~pediu; +fonte; #misterio
E a fonte ouviu errado. | +fonte; -; *magico ~errado; #erro ~errado
${c.O.fa}
###
Naquela noite, eu fui atrás da fonte. | @praça noite; H furtivo ~atrás; +fonte
°Estava seca há cinquenta anos. | H ombros ~seca; +fonte; #grilosilencio
Mas no fundo dela tinha uma porta pequena. | H assustar ~porta; +porta; !medio H
${c.D.ut}
${c.O.abrir}
Lá dentro, só uma luz e uma foto antiga. | @caverna; *luzdivina H ~luz; H procurar ~foto; !medio H
Na foto, a criança do pedido. | Criança acenar ~criança; !medio Criança; #misterio
Com ${c.D.m}. | =Criança detalhe ${c.dk}; Criança parado; !detalhe Criança; #tadum
${c.D.o} | H assustar; !close H
Eu conhecia aquele sorriso. | H chorar ~sorriso; !close H
Era a minha avó. | =Vó detalhe ${c.dk}; Vó acenar ~avó; *luzdivina Vó ~avó; !medio Vó
Pode desfazer, falou uma voz na água. Mas custa uma coisa. | +fonte; @praça noite; *magico ~água; H assustar ~custa
${c.fim({feliz:`Eu ofereci a minha melhor lembrança com ela. | H rezar ~lembrança; *coracoes H ~lembrança; !close H
A fonte pensou, e devolveu. Essa era boa demais para levar. | +fonte; *magico ~devolveu; H comemorar ~boa
De manhã, a regra tinha acabado. | @praça manhã; M comemorar ~acabado; *confete ~acabado; !aberto
E ninguém foi embora. | Vó abracar H ~embora; *coracoes Vó; !aberto`,triste:`Eu ofereci a minha melhor lembrança com ela. | H rezar ~lembrança; *coracoes H; !close H
De manhã, a regra tinha acabado. | @praça manhã; M comemorar ~acabado; *confete; !aberto
E uma senhora simpática me deu bom dia. | Vó acenar ~simpática; H chorar ~dia; #triste ~senhora
Eu não lembro de onde eu conheço ela. | H pensar ~lembro; !close H`,virada:`Eu fiz o meu pedido bem devagar, para ela ouvir direito. | H rezar ~pedido; +fonte; !medio H
A fonte respondeu: feito. | *luzdivina ~feito; H assustar ~feito; #ding ~feito
°De manhã, a regra tinha mudado. | @praça manhã; M assustar ~mudado; !aberto
Ela ouviu errado de novo. | H facepalm ~errado; #tadum ~novo; !close H`})}
${c.O.ec}`},
cadeado:{t:'A regra era um cadeado',mon:1,f:c=>`Um dia, eu resolvi quebrar a regra de propósito. | @praça; H joia ~propósito; !medio H
°Só para ver. | H ombros; !close H
${c.quebra}
Primeiro, silêncio. | M parado; #grilosilencio; !aberto
Depois, os passarinhos pararam. | H procurar ~pararam; +passaro
E alguma coisa respirou embaixo da praça. | *tremor ~respirou; H assustar ~respirou; #grave ~respirou; !aberto
A minha avó ficou branca. | Vó assustar ~branca; !close Vó
A regra não era castigo, ela falou. Era cadeado. | Vó sussurrar ~cadeado; H assustar ~cadeado; #tadum ~cadeado
${c.O.fa}
###
Naquela noite, o chão abriu. | @praça noite; *rachadura ~abriu; *tremor ~chão; M sair ~abriu; !aberto
E {v} saiu, do tamanho de um prédio. | V rugir ~saiu; !aberto
°Todo mundo correu. | M sair; #sirene; !aberto
${c.D.ut}
Eu fiquei. A culpa era minha. | H parado ~fiquei; V parado; !aberto
${c.O.parar}
Aí {v} olhou bem para mim. | V parado ~olh; !close V
E apontou para ${c.dart}. | V apontar ~apontou; H assustar; !detalhe H
${c.D.o} | H pensar; !close H
Foi {v} quem me deu, no dia em que eu nasci. | *flash; V acenar ~deu; *luzdivina V; !medio V
Ele não estava preso por ser mau. | V sentar ~mau; !medio V
Estava preso porque esqueceram de abrir. | V chorar ~esqueceram; #triste ~abrir; !close V
${c.fim({feliz:`Então a cidade fez uma regra nova. | @praça manhã; Prefeito apontar ~nova; M aplaudir; !aberto
Ninguém fica trancado sozinho. | H abracar V ~ninguém; *coracoes V ~sozinho; !aberto`,triste:`Ele me abraçou, e virou pedra de novo. | V abracar H ~abraçou; *gelo V ~pedra; #triste ~pedra; !aberto
Por vontade própria, dessa vez. | V parado; H chorar ~vontade; !medio V`,virada:`Ele me agradeceu, e olhou para trás. | V reverencia ~agradeceu; V assustar ~trás; !aberto
Porque ele também era um cadeado. | *tremor ~também; *trevas ~cadeado; H assustar ~cadeado; #tadum ~cadeado; !aberto`})}
${c.O.ec}`},
irma:{t:'O que sobrou da minha irmã',tag:'parar',f:c=>`Quem me deu ${c.D.a.replace(/^(uma|um) /,(m,a)=>a==='uma'?'essa ':'esse ').replace(/^metade/,'essa metade')} foi a minha irmã. | Irmã acenar; =Irmã detalhe ${c.dk}; H acenar; !aberto
Ela tinha igual. | Irmã joia ~igual; !detalhe Irmã
No ano passado, ela quebrou a regra. | @cidade noite; Irmã correr ~quebrou; !medio Irmã
E {v} levou ela. | V andar ~levou; *trevas ~levou; Irmã sair ~levou; #triste; !aberto
A cidade inteira fingiu que ela nunca existiu. | M ombros ~fingiu; !aberto
Eu não. | H bravo; !close H
${c.O.fa}
###
Ontem eu achei uma pista. | @cidade; H procurar ~pista; *ideia H ~pista; !medio H
Alguém deixou um desenho na minha janela. | @quarto noite; H assustar ~janela; +janela
°Só a minha irmã desenhava torto assim. | H chorar ~torto; !close H
O desenho mostrava o porão da prefeitura. | @masmorra; H furtivo ~porão; +tocha
${c.D.ut}
Lá embaixo, {v} estava de costas. | V parado ~costas; H assustar; #coracao; !aberto
°Eu respirei fundo. | H concordar; !close H
${c.O.parar}
Quando ele virou, eu vi. | V parado ~virou; !medio V
{Vc} usava ${c.D.m}. | =V detalhe ${c.dk}; V parado; !detalhe V; *exclamacao H; #tadum
${c.D.o} | H assustar; !close H
Quem toma conta da regra, esquece quem era. | V ombros ~esquece; #misterio ~era; !medio V
Eu cheguei perto e falei o apelido dela. | H sussurrar V ~apelido; !aberto
${c.fim({feliz:`A armadura caiu no chão. | V cair ~caiu; *luzdivina V ~caiu; #vidro ~chão; !aberto
E era ela, com a mesma cara de sono. | Irmã espreguicar ~ela; H comemorar ~sono; *coracoes Irmã ~ela; !aberto
Você demorou, ela falou. | Irmã bracoscruzados ~demorou; H rir ~falou; !aberto`,triste:`Por um segundo, ela lembrou. | *luzdivina V ~lembrou; V chorar ~lembrou; !close V
Vai embora, antes que eu esqueça, ela pediu. | V apontar ~embora; H chorar ~esqueça; !aberto
Toda noite, eu volto lá e conto de novo quem ela é. | H ler ~conto; V sentar ~conto; #triste; !aberto`,virada:`A armadura caiu, e era ela. | V cair ~caiu; Irmã levantar ~ela; *luzdivina Irmã; !aberto
E a armadura vazia olhou para mim. | V levantar ~olh; H assustar ~mim; #tadum ~mim; !aberto
Ela ainda precisava de alguém dentro. | *trevas ~dentro; H assustar ~alguém; !close H`})}
${c.O.ec}`},
trato:{t:'A terceira pergunta',f:c=>`Uma vez por ano, {v} aceita um desafio. | @praça noite; V parado; M assustar; #sino; !aberto
São três perguntas. Quem acerta, muda a regra. | V apontar ~três; !medio V
Quem erra, vai trabalhar para ele. | M assustar ~erra; !aberto
°Ele tem muitos funcionários. | V cintura; !close V
Este ano, ninguém quis ir. | M silencio ~ninguém; !aberto
Eu espirrei, e acharam que eu levantei a mão. | H espirrar ~espirrei; M apontar ~acharam; #trombone ~mão; !aberto
${c.O.fa}
###
Primeira pergunta, ele falou. O que é seu, mas os outros usam mais? | @praça noite; V apontar ~pergunta; !medio V
O meu nome, eu respondi. | H joia ~nome; #ding ~nome; !close H
°A praça respirou. | M aplaudir ~respirou; !aberto
Segunda. O que quanto mais você tira, maior fica? | V bracoscruzados; !medio V
${c.D.ut}
Um buraco, eu falei. | H comemorar ~buraco; #ding ~buraco; !medio H
Ele não gostou. | V bravo ~gostou; *tremor ~gostou; !close V
Terceira. O que eu mais quero? | V parado; #misterio ~quero; !detalhe V
°Ninguém nunca acertou essa. | M negar ~nunca; !aberto
Eu olhei bem para ele, e vi ${c.D.m}. | =V detalhe ${c.dk}; H assustar ~vi; !detalhe V; #tadum
${c.D.o} | H pensar; !close H
Aí eu entendi a pergunta. | *ideia H ~entendi; H concordar ~entendi; !medio H
${c.O.parar}
Você quer que alguém pergunte de você, eu falei. | H chamar ~pergunte; V assustar ~você; !aberto
°Ninguém respirava. | M parado; #grilosilencio; !aberto
${c.fim({feliz:`Ele sentou no chão e contou a vida inteira. | V sentar ~sent; H sentar ~contou; M sentar; !aberto
Levou nove horas. Foi a melhor sexta-feira do ano. | @praça manhã; V rir ~melhor; H rir; *coracoes V; !aberto`,triste:`Certo, ele falou. E tirou o chapéu. | V reverencia ~certo; !medio V
Agora a vaga dele é minha. | =H costas capa; H parado ~vaga; #triste ~minha; !close H`,virada:`Quase, ele falou. | V negar ~quase; #erro ~quase; !close V
Eu queria que alguém errasse com carinho. | V rir ~carinho; H facepalm ~errasse; !aberto
Eu comecei na segunda-feira. | @escritório; H escrever ~comecei; V cintura; #tadum`})}
${c.O.ec}`}};
// ---- enredos de tema livre ----
const MOTIVO=[[/sol|luz|fogo|lua|estrela|brilho/,'Eu só tinha medo do escuro','De dia, {x} é de todos. De noite, dorme com {v}.'],[/bolo|comida|pao|doce|chocolate|pizza|sorvete/,'Ninguém nunca guardou um pedaço para mim','Agora, {v} ganha sempre a primeira fatia.'],[/cor|cores|musica|som|riso|alegria/,'Eu queria saber como era por dentro','Agora, {v} pede emprestado. E devolve.'],[/coroa|trono|tesouro|ouro|joia|dinheiro/,'Diziam que com isso as pessoas ficavam por perto','{Vc} trocou o tesouro por uma cadeira na mesa.'],[/./,'Ninguém nunca me chamou para nada','No domingo, {v} chegou primeiro, com sobremesa.']];
const NAOVAI=[['O prefeito tinha uma reunião. | Prefeito negar ~reunião; !medio Prefeito','O valente da vila torceu o pé. Olhando a notícia. | Tião cair ~pé; #trombone ~notícia'],['O cavaleiro lembrou que tinha dentista. | Cavaleiro sair ~dentista; !medio Cavaleiro','O segundo cavaleiro foi segurar a mão dele. | Guarda sair ~segurar; #trombone'],['Fizeram um sorteio, e o papel sorteado fugiu. | M procurar ~fugiu; !aberto','O dono do papel também. | Tião sair ~também; #whoosh']];
const PROVA=[
`No caminho tinha uma ponte, e na ponte tinha um bode muito sério. | @floresta; +ponte; Bode bracoscruzados; H andar
Só passa quem me fizer mudar de ideia, ele falou. | Bode negar ~passa; !medio Bode
[Eu falei|{H} falou]: então não deix[o|e] você passar. | H bracoscruzados; !close H
O bode pensou por um minuto. E deixou. | Bode pensar ~pensou; H andar ~deixou; *interrogacao Bode ~minuto`,
`A noite caiu no meio da floresta. | @floresta noite; H assustar ~caiu; #vento
Mil olhos acenderam entre as árvores. | *trevas ~olhos; H assustar ~acenderam; !medio H
[Eu acenei|{H} acenou]. | H acenar; !close H
Os olhos acenaram de volta. Eram vaga-lumes educados. | *luzdivina ~volta; H rir ~educados; *magico`,
`Do outro lado da montanha, nevava para cima. | @neve; H procurar ~cima; *nevasca; !medio H
[Eu perdi|{H} perdeu] uma bota e [ganhei|ganhou] um pinguim. | Pinguim andar ~pinguim; H cair ~bota; !aberto
O pinguim não pediu explicação. | Pinguim parado; !close Pinguim
Só foi junto. | Pinguim andar; H andar; !aberto`,
`Uma velha vendia atalhos numa barraca. | @floresta; +barraca; Vovó chamar ~atalhos; H andar
Custa um segredo, ela falou. | Vovó sussurrar ~segredo; !close Vovó
[Eu contei|{H} contou] o maior de todos. | H sussurrar Vovó ~contou; H vergonha
Ela riu tanto que deu dois atalhos. | Vovó rir ~riu; H comemorar ~dois; #ding ~dois`,
`O deserto tinha uma placa: não pise na areia. | @deserto; +placa; H ler
Tudo era areia. | H procurar; !aberto
[Eu atravessei|{H} atravessou] plantando bananeira. | H bananeira ~bananeira; !medio H
Um cacto bateu palma. | +cacto; H reverencia ~palma; #aplauso ~palma`,
`Na caverna, o eco respondia antes. | @caverna; H assustar ~eco; !medio H
Quem está aí?, o eco falou. | *ondasonora ~aí; H procurar ~aí; #misterio
[Eu ainda não tinha|{H} ainda não tinha] perguntado nada. | H assustar ~nada; !close H
[Eu saí|{Ela} saiu] sem fazer barulho nenhum. | H furtivo ~barulho; !medio H`,
`O rio só deixava passar quem contasse uma piada. | @floresta; H apontar ~piada; !medio H
[Eu contei|{H} contou] a do pastel. | H chamar ~pastel; !close H
O rio não riu. Mas os peixes, sim. | *agua ~rio; H ombros ~riu; H rir ~peixes
[Atravessei|Atravessou] nas costas do maior. | +peixe; H cavalgar ~costas; *agua ~costas`,
`Um gigante dormia em cima da estrada. | @campo; Ogro dormir; H assustar ~gigante; !aberto
Dava para dar a volta. Em três dias. | H facepalm ~dias; !close H
[Eu cantei|{H} cantou] uma música de acordar ao contrário. | H cantar ~cantou; *notas H
Ele virou para o lado, e abriu caminho. | Ogro girar ~virou; H correr ~caminho; !aberto`];
const LIVRES={
busca:{f:c=>`${c.ab}
${c.ap}
${c.D.pl}
${c.O.pl}
Quem levou foi {v}. | ${c.lv}; V rir ~levou; ${c.xv}; #tadum; !aberto
Todo mundo tinha um motivo para não ir atrás. | @praça; M ombros; !aberto
${sorte(NAOVAI).join('\n°')}
${c.O.fa}
[Então eu fui|Então {H} foi]. | H concordar ~foi; !close H; #vitoria
${c.ali}${c.prova()}
###
Até que [eu cheguei|{H} chegou] no esconderijo {dv}. | ${c.lv}; H furtivo ~esconderijo; ${c.xv}; #misterio
${c.D.ut}
{Vc} apareceu, enorme, na contraluz. | V rugir ~apareceu; *trevas; !aberto
°Volta para casa, pequen{o}, falou. | V apontar ~volta; !medio V
[Eu tentei correr|{H} tentou correr]. Não deu. | H correr ~correr; V investida ~deu; *poeira H; !aberto
[Eu tentei lutar|{Ela} tentou lutar]. Pior ainda. | H socar V ~lutar; H cair ~pior; #soco ~lutar; !aberto
${c.O.parar}
Por que você fez isso?, [eu perguntei|{H} perguntou]. | H chamar ~isso; !close H
°{Vc} demorou para responder. | V vergonha ~demorou; !medio V
${c.mot[1]}. | V chorar; #triste; !close V
Aí [eu vi|{H} viu] que {v} também tinha ${c.D.m}. | =V detalhe ${c.dk}; H assustar ~viu; !detalhe V; #tadum
${c.D.o} | H pensar; !medio H
${c.fim({feliz:`[Eu estendi|{H} estendeu] a mão. | H apontar V ~mão; V acenar; *coracoes V ~mão; !aberto
{Xc} {voltou} para o lugar. | @praça manhã; *luzdivina ~volt; M comemorar ~lugar; ${c.xv}; !aberto
${c.mot[2]} | V rir; H rir; !aberto`,triste:`{Vc} devolveu {x}, e sumiu na neblina. | *fumaca V ~neblina; V reverencia ~devolveu; #triste; !aberto
{Xc} {voltou}. | @praça manhã; M comemorar; !aberto
Mas toda noite [eu deixo|{H} deixa] a porta encostada. | @sala noite; +porta; H procurar ~porta; #triste`,virada:`{Xc} {voltou} para o lugar. | @praça manhã; M comemorar ~volt; *confete; !aberto
Naquela noite, contaram direito. | @praça noite; H assustar ~contaram; !medio H
Agora eram dois. | *exclamacao H ~dois; H assustar ~dois; #tadum ~dois; !close H`})}
${c.O.ec}`},
sonho:{f:c=>`${c.ab}
${c.ap}
${c.D.pl}
Todo mundo riu. | @praça; M rir ~riu; #trombone; !aberto
${c.O.pl}
Isso não ajuda em nada, falou {v}. | V negar ~nada; !medio V
{Vc} era {ov} melhor nisso. Todo ano ganhava. | V comemorar ~melhor; +trofeu
°Faltava uma semana para o grande dia. | H assustar ~semana; #subida ~semana; !close H
No primeiro treino, [eu caí|{H} caiu]. | @campo; H cair ~treino; #trombone; !medio H
°No segundo, [caí|caiu] melhor. | H cair ~melhor; H joia; !medio H
${c.O.fa}
${c.ali}###
O grande dia chegou. | @palco; H assustar ~chegou; M aplaudir ~chegou; #aplauso; !aberto
{Vc} foi primeir{ov}, e foi perfeit{ov}. | V mortal ~perfeito; *confete V ~perfeito; !medio V
Aí chamaram [o meu nome|{H}]. | H assustar ~chamaram; *foco H ~chamaram; !close H
${c.D.ut}
No meio de tudo, a luz do palco apagou. | *trevas ~apagou; M assustar ~apagou; #erro ~apagou; !aberto
Até {v} travou. | V assustar ~travou; !close V
${c.O.achar}
E [eu continuei|{H} continuou], no escuro, do [meu|seu] jeito. | H dancar ~jeito; *magico H ~jeito; !medio H
Quando a luz voltou, ninguém ria. | *luzdivina H ~volt; M parado; !aberto
Todo mundo estava de pé. | M aplaudir ~pé; *confete ~pé; #aplauso ~pé; !aberto
${c.fim({feliz:`{Vc} veio [me|] perguntar qual era o segredo. | V chamar H ~segredo; H ombros; !aberto
[Eu mostrei|{H} mostrou] ${c.dart}. Era só isso. | !detalhe H; H joia ~só; #ding ~isso`,triste:`O prêmio ficou com {v}. | V comemorar ~prêmio; +trofeu; #triste
Mas foi atrás [de mim|de {H}] que as crianças correram. | Criança correr ~crianças; H rir ~crianças; *coracoes H; !aberto`,virada:`O juiz levantou a nota. | Juiz apontar ~nota; H assustar ~nota; !medio Juiz
Era o dono {do} ${c.O.n}. | *exclamacao H ~dono; !close Juiz; #tadum
Eu procurava quem soubesse usar, ele falou. | Juiz reverencia ~usar; *luzdivina H ~usar; !aberto`})}
${c.O.ec}`},
fora:{f:c=>`${c.ab}
${c.ap}
${c.D.pl}
${c.O.pl}
${c.ali}No primeiro dia, ninguém soube o que dizer. | ${c.lc}; M parado; H acenar ~dia; #grilosilencio; !aberto
O segundo foi pior. | ${c.lc}; H cair ~pior; #trombone ~pior; !medio H
${c.mico}
{Vc} avisou: mais um erro, e rua. | ${c.lc}; V apontar ~rua; H assustar ~rua; !aberto
${c.O.fa}
###
Aí chegou o dia que ninguém esperava. | ${c.lc}; M assustar ~esperava; #sirene; !aberto
Tudo parou de funcionar ao mesmo tempo. | *curtocircuito M ~funcionar; *fumaca ~tempo; M surtar ~parou; #erro ~parou; !aberto
{Vc} se escondeu embaixo da mesa. | +mesa; V agachar ~escondeu; !medio V
${c.D.ut}
°Todo mundo olhou para {H}. | M apontar ~olh; H assustar ~{H}; !aberto
${c.O.achar}
O problema era pequeno, e estava onde ninguém olhava. | H procurar ~pequeno; *ideia H ~olhava; !close H
Um clique, e tudo voltou. | H empurrar ~clique; *luzdivina ~volt; #ding ~clique; !medio H
°Silêncio. | M parado; !aberto
Depois, a maior salva de palmas do ano. | M aplaudir ~palmas; *confete ~palmas; #aplauso; !aberto
${c.fim({feliz:`{Vc} saiu debaixo da mesa com um crachá novo. | V levantar ~saiu; H comemorar ~novo; !aberto
Estava escrito: indispensável. | H chorar ~indispensável; *coracoes H; !close H`,triste:`No dia seguinte, a cadeira estava vazia. | ${c.lc}; +cadeira; -; #triste
Tinha só ${c.O.g==='f'?'a':'o'} ${c.O.n} e um bilhete: precisam de mim em outro lugar. | M chorar ~bilhete; !aberto`,virada:`{Vc} pediu desculpas, e tirou o crachá. | V reverencia ~desculpas; !medio V
Embaixo do terno, tinha ${c.D.m}. | =V detalhe ${c.dk}; !detalhe V; H assustar; #tadum
Shh, falou. Também estou disfarçad{ov}. | V silencio ~shh; H rir ~também; !aberto`})}
${c.O.ec}`}};
// ---- leitura do pedido ----
const MAUV=/monstr|gigante|enorme|colossal|vilao|vila\b|bruxa?|dragao|vampir|ogro|kraken|lobisomem|fantasma|demonio|rob[oô] gigante|pirata|ladrao|ladra|serpente|minotauro|ciclope|zumbi|chefe|rival/;
const FEMN=n=>/a$|ã$/.test(sa(n))&&!/^(luca|joshua|noa)$/.test(sa(n))||/^(iris|beatriz|isabel|raquel|alice|ester|liz|vo)$/.test(sa(n));
const artD=(n)=>{const s=sa(n).split(' ')[0];return/(a|ora|ã|dade|gem|cao)$/.test(s)&&!/^(pirata|mapa|planeta|fantasma|problema|sistema|poeta|guarda|dia|atleta|artista|astronauta|dentista|careta|panda|gorila|koala|chapa)$/.test(s)||/^(mulher|flor|cor|luz|noite|chave|arvore|ponte|nuvem|vez|voz|avestruz|serpente|gente|mae|irma|nave|torre)$/.test(s)?'f':'m'};
function lePedido(txt){const t=sa(txt).replace(/\s+/g,' '),op=criaDe(txt),S={txt,cid:NUCID.test(t),g:op.g,min:minutos(t)||PREF.min,est:estiloDe(t)};
 S.eu=S.cid||/\b(eu|meu|minha)\b/.test(t);S.nome=(txt.match(/\b(?:chamad[oa]|se chama|meu nome [eé]|de nome)\s+([A-ZÀ-Ý][a-zà-ÿ]+)/)||[])[1]||(/^(nest|ness|numa?$|neste|onde|quando|quem|todo|era)/.test(sa(op.heroi||''))?null:op.heroi)||null;
 // seres, na ordem em que aparecem
 const seres=[];const rs=/\b(um|uma|o|a|seu|sua|dois|duas)\s+((?:[a-zà-ÿ-]+\s?){1,9})/gi;const baixo=' '+txt+' ';let m;const corta=f=>f.split(/\b(?:que|quando|chamad[oa]|desafi\w+|derrot\w+|visita|conhece|usa|enfrenta|luta|encontra|ataca|contra|para|pra|precisa|quer|foge|descobre|roub\w+|procura|tenta|salva|vira|vai|chega|chegam|trabalha|perd\w+|ach\w+|e|mas|na|no|numa|num|em|onde|sonha|cuida|ganha|recebe|vive|mora)\b/i)[0].trim();
 while((m=rs.exec(baixo))){const f=corta(m[2]);const w=sa(f).split(' ')[0],lon=m.index+m[1].length+1+Math.max(1,f.length);rs.lastIndex=m.index+m[1].length+1+Math.max(1,w.length);if(!f)continue;if(/^(cidade|mundo|vila|regra|historia|video|animacao|comedia|terror|aventura|final|dia|noite|vez|minuto|poder|numero|desafio|cabelo|chapeu|oculos)/.test(w))continue;const pd=papelDe(w);if(pd&&!(itemDe(w)&&!modeloEm(w))&&(rs.lastIndex=lon))seres.push({f,w:f.split(/\s+/)[0],fem:/^(uma|a|sua|duas)$/i.test(m[1]),i:m.index,mau:MAUV.test(sa(f))})}
 const contra=t.search(/\b(contra|enfrent\w+|luta\w* com|foge de|fugir de|derrot\w+|ataca|persegue|roubou|roubaram|rouba)\b/);let v=seres.find(s=>s.mau)||null;const her=seres.find(s=>s!==v)||null;if(!v&&seres.length>1&&contra>0)v=seres.find(s=>s!==her);S.her=her;S.vil=v;S.ali=seres.find(s=>s!==v&&s!==her)||null;
 // objetivo
 const g1=txt.match(/\b(roubou|roubaram|rouba|levou|escondeu|quebrou|apagou|comeu)\s+(o|a|os|as|todos os|todas as)\s+([a-zà-ÿ-]+(?:\s+d[eao]s?\s+[a-zà-ÿ-]+)?)/i),g2=txt.match(/\b(recuperar|procura\w*|buscar|busca|encontrar|achar|salvar|resgatar|perdeu)\s+(o|a|os|as|seu|sua|um|uma)\s+([a-zà-ÿ-]+(?:\s+(?:perdid[oa]|d[eao]s?\s+[a-zà-ÿ-]+))?)/i),g3=txt.match(/\b(?:quer(?:ia)?|sonha em|sonha|sonhava em)\s+((?:ser|virar|ter|aprender|ganhar|voar|cantar|dan[cç]ar|cozinhar|vencer|tocar|conhecer)\b[^.,;!?]*)/i),gx=g1||g2;if(gx){S.x=[/^(seu|um)$/i.test(gx[2])?'o':/^(sua|uma)$/i.test(gx[2])?'a':gx[2].toLowerCase(),gx[3].toLowerCase()];S.alvo='busca';if(S.ali&&sa(S.x[1]).includes(sa(S.ali.w)))S.ali=null}else if(g3){S.alvo='sonho';S.quer=g3[1].split(/ e (?:usa|tem|vive|mora|n[aã]o)| com | mas | no | na /i)[0].trim()}
 // objeto e detalhe
 const semX=S.x?t.replace(sa(S.x[1]),''):t;for(const[r,k]of DETR)if(r.test(semX)){S.det=k;break}
 const obs=[['guarda-chuva',/guarda-?\s?chuva|sombrinha/],['relogio',/relogio/],['chave',/\bchaves?\b/],['apito',/apito/],['lanterna',/lanterna/],['livro',/\blivro|diario|caderno/],['lapis',/\blapis|caneta|pincel|giz/],['espelho',/espelh/],['pastel',/\bpastel|pao\b|sanduiche|coxinha/],['flor',/\bflor(es)?\b|rosa\b/],['sino',/\bsinos?\b/],['mapa',/\bmapas?\b/],['ioio',/\bioio/],['violino',/violino/],['cofrinho',/cofrinho/],['semente',/\bsementes?\b/],['bussola',/bussola/]];const ob=obs.find(([,r])=>r.test(semX));if(ob)S.obj=ob[0];else{const mc=txt.match(/\b(?:com|carrega|leva|ganha|ganhou|usa|tem|encontra|encontrou|acha|achou|herdou)\s+(um|uma)\s+([a-zà-ÿ-]+)(?:\s+(m[aá]gic[oa]|encantad[oa]|quebrad[oa]|velh[oa]|dourad[oa]|antig[oa]|falante|[a-zà-ÿ]{2,}(?:ad|id)[oa]))?/i);if(mc){const w=sa(mc[2]),vis=itemDe(w)||({violino:itemDe('violao'),guitarra:itemDe('violao'),mapa:itemDe('jornal'),carta:itemDe('jornal'),bilhete:itemDe('jornal'),pocao:itemDe('garrafa')})[w]||null;if(!papelDe(w)&&!/^(poder|dia|cidade|problema|ideia|final|cicatriz|cachecol|medalha|luva|curativo|mecha|chapeu|bone|capa|oculos|cabelo|numero|monstro|roupa|vestido|olho|chifre|asa|barba|bigode|rabo|amig|medo|plano|sonho|segredo|sorriso|jeito|rosto|pele|famili|irma|vontade|dom\b|defeito|doenca|marca|estrela|gente|pessoa|lugar|casa|festa|luta|briga|surpresa|misterio|coracao|corpo|cabeca|perna|braco|mao)/.test(w)&&w.length>2){S.objL={n:mc[2].toLowerCase()+(mc[3]?' '+mc[3].toLowerCase():''),g:/^uma$/i.test(mc[1])?'f':'m',v:vis}}}}
 S.corO=(()=>{const k=S.obj||S.objL?.n.split(' ')[0];if(!k)return null;const i=t.indexOf(sa(k).slice(0,5));return i<0?null:corEm(t.slice(i,i+34))})();
 const lg=lugarDe(t.replace(/nest[ae] (cidade|escola|vila)/,'').replace(S.cid?/\b(vai|vao|some|somem|acaba|acorda|aparece)( parar)? (para|pra|pro|na|no|em|num|numa) (o |a |um |uma )?[a-z]+/g:/^$/,''));S.lugar=lg.base||(!S.cid&&LTEMA.find(([r])=>r.test(t))?.[1])||null;S.ceu=lg.ceu;
 S.fim=/final (triste|melancolic)|termin\w+ (triste|mal)|emocionante/.test(t)?'triste':/final feliz|termin\w+ bem|\bfof[oa]\b/.test(t)?'feliz':/reviravolta|plot twist|final (inesperado|surpreendente|surpresa|aberto|chocante)/.test(t)?'virada':null;S.sem=[...t.matchAll(/\bsem (?!querer|parar|fim|nome|graca|falar)([a-z]+)/g)].map(z=>z[1]);
 S.vert=!/horizontal|youtube longo|deitado/.test(t);
 if(S.cid){const mm=txt.match(/n(?:est|ess)[ae] (cidade|mundo|vila|escola|rua|bairro|planeta|reino|lugar)[\s,.…:]*(.*)$/is);let R=(mm?mm[2]:'').split(/[.!…\n]|,? (?:e|mas) (?:um|uma) (?:menin|garot|crian|homem|mulher|jovem|dia)/i)[0].trim().replace(/["”]+$/,'').replace(/\s+/g,' ');S.onde=(mm?mm[1]:'cidade').toLowerCase();S.R=R?R[0].toLowerCase()+R.slice(1):''}
 const pm=lePremissa(txt);if(pm&&!leFalta(txt)&&(!S.her||pm.t||pm.iv||/\b(todo mundo|ninguem|quem|proibid|pessoas)/.test(sa(pm.R)))){S.cid=true;S.eu=true;S.onde=pm.onde;S.R=pm.R;S.t=pm.t||null;S.iv=pm.iv||null;if(S.t&&S.vil&&sa(S.t.x).includes(sa(S.vil.w)))S.vil=null;if(S.iv){S.vil=null;S.her=null}{const mv=pm.mais.join(' ').match(/(?<![a-zà-ÿ])(ladr[aã]o|ladra|vil[aã]o|vil[aã]|bandido|bruxa|monstro|rei|rainha)(?![a-zà-ÿ])/i);if(!S.vil&&mv){const k=sa(mv[1]);S.vil={f:({ladrao:'homem com capa preta',ladra:'mulher com capa preta',vilao:'homem com capa preta e chapéu',vila:'mulher com capa roxa',bandido:'homem com capa preta'})[k]||mv[1].toLowerCase(),w:mv[1].toLowerCase(),fem:/^(ladra|vila|bruxa|rainha)$/.test(k),mau:true}}}S.mais=pm.mais;if(S.lugar&&NOMEPRE[S.lugar]&&/^(cidade|rua)$/.test(sa(NOMEPRE[S.lugar]))&&!/@/.test(txt))S.lugar=null;if(S.t){const k=sa(S.t.x).split(' ')[0];if(S.objL&&(sa(S.objL.n).includes(k)||/super|poder/.test(sa(S.objL.n))))S.objL=null;if(S.obj&&sa(S.obj).startsWith(k.slice(0,5)))S.obj=null;if(S.det&&/^(medalha|luva|marca)/.test(k))S.det=null;S.x=null;S.alvo=null}if(S.her&&/^(crianc|pesso|morador)/.test(sa(S.her.w)))S.her=null;if(!pm.mais.length&&S.her&&S.t)S.her=null}
 if(!S.cid){const fl=leFalta(txt);if(fl){S.cid=S.eu=true;S.onde='cidade';S.falta=1;S.mais=[];S.R='todo mundo tem '+fl.x;S.t={x:fl.x,tem:true,art:false,poder:false,Y:null};S.fem_=fl.fem;if(S.her&&/^(menin|garot|pesso)/.test(sa(S.her.w)))S.her=null;else if(S.her)S.her.f=S.her.w;S.x=null;S.alvo=null;S.objL=null}}
 if(!S.cid){const am=txt.match(/\bamizade (?:entre|d[eo])\s+(um|uma|o|a)\s+([a-zà-ÿ-]+)\s+e\s+(?:de\s+)?(um|uma|o|a)\s+([a-zà-ÿ-]+)/i);if(am){const q=(a1,w)=>({f:papelDe(sa(w))&&!itemDe(w)?w.toLowerCase():/flor|planta|arvore/.test(sa(w))?'monstro fofo pequeno de planta':'monstro fofo pequeno',w:w.toLowerCase(),fem:/^(uma|a)$/i.test(a1),am:1});S.her=q(am[1],am[2]);S.ali=q(am[3],am[4]);S.vil=null;S.obj=null;S.objL=null;S.x=null;S.alvo='duo'}const d=am?null:leDom(txt);if(d){S.dom=d;S.objL=null;S.obj=null;S.x=null;S.alvo='dom'}else if(!am&&!S.x&&!S.quer){const y=leDote(txt,S.her);if(y){S.dote=y;S.alvo='dote';S.her.f=S.her.f.split(/\s+que\s/)[0]}else if(S.her&&(S.ali||S.vil&&!S.vil.mau)&&!S.lugarT&&/\be\s+(um|uma|o|a)\b|amizade|amig/.test(t)){if(!S.ali){S.ali=S.vil;S.vil=null}S.alvo='duo'}}}
 if(!S.her&&!S.cid&&!S.dom&&!S.vil){const z=txt.match(/(?:^|\b(?:sobre|de|com)\s+)(um|uma)\s+([a-zà-ÿ-]{3,})\s+(?:que\s+)?[a-zà-ÿ]+/i);if(z&&!/^(historia|video|animacao|cidade|mundo|vila|dia|noite|lugar|escola|reino|planeta|ilha|aventura|comedia|filme|curta|conto|casa|festa|final)$/.test(sa(z[2]))&&!lugarDe(sa(z[2])).base){const w=z[2].toLowerCase();S.her={f:({velho:'vovô com barba',velha:'vovó',crianca:'menino',jovem:'homem'})[sa(w)]||(papelDe(sa(w))?w:/a$/.test(w)?'mulher':'homem'),w,fem:/^uma$/i.test(z[1]),am:1}}}
 if(!S.her&&S.vil&&S.quer&&!S.cid){S.her=S.vil;S.vil=null}if(!S.lugar&&/\b(marte|jupiter|saturno|venus|espaco|planeta|orbita)\b/.test(t)){S.lugar=lugarDe('espaco').base||null}
 S.sem_=1;return S}
// ---- monta a história ----
function planeja(S){return comSemente(S.seed||(S.seed=(Math.random()*4e9)>>>0),()=>{
 const O=S.objL?objLivre(S.objL.n,S.objL.g,S.objL.v):OBJ[S.obj]||OBJ[S.obj_||(S.obj_=sorteiaObj(PREF.usO))],dk=S.det||S.det_||(S.det_=sorte(Object.keys(DET).filter(k=>!(PREF.usD||[]).includes(k)))),D=DET[dk];
 const hb=S.her?descreve(S.her.f):null,fem=S.nome?FEMN(S.nome):S.her?S.her.fem:(S.fem_??(S.fem_=Math.random()<.3&&!S.eu)),H=S.nome||(S.her&&!/^(menin|garot|jovem|crianc|homem|mulher|heroi|rapaz|moc)/.test(sa(S.her.w))&&!S.cid?cap2(S.her.w):S.H_||(S.H_=sorte(fem?['Lia','Nina','Malu','Dora','Iara','Tuca']:NHER)));
 const el={},R=S.cid?leRegra(S.R||'ninguém pode olhar para trás'):null,fimK=S.fim||S.fim_||(S.fim_=sorte(['Comédia','Fofura'].includes(S.g)?['feliz','feliz','virada']:S.g==='Terror'?['virada','virada','triste']:['feliz','virada','virada','triste'])),fim=o=>o[fimK];
 let v,vf='',ov=S.vil?.fem?'a':'o';
 if(S.vil){const w=S.vil.w.toLowerCase();v=(S.vil.fem?'a ':'o ')+w;el.V=/monstr|criatura|besta/.test(sa(S.vil.f))?S.vil.f+' #'+(S.seed%9999):S.vil.f;vf=`${cap2(S.vil.fem?'ela':'ele')} nunca falou o nome para ninguém.`}
 const c={O,D,dk,fim,dart:(/^(cicatriz|estrela|medalha|mecha branca|luva)$/.test(dk)?'a ':'o ')+D.n,xv:'V cintura',prova:()=>'',ali:''};if(S.ali){const w=S.ali.w.toLowerCase(),N=cap2(w);el[N]=S.ali.f;c.ali=`${S.ali.fem?'A':'O'} ${w} foi junto, sem ninguém pedir. | ${N} andar ~junto; H andar; !aberto\n`}if(S.sem.some(x=>/luta|violenc|briga|soco/.test(x)))c.paz=1;
 let tx,tit,ch,extra=[];const pessoa=S.eu?0:1;
 const nv=S.cid?tramaNova(S,R,c,el):null;let semD=0,Ox=null;if(nv){S.trama=nv.k;v=nv.v;ov=nv.ov;tx=nv.tx;extra=nv.extra;tit=nv.tit;ch=tit;Ox=nv.X;semD=S.det?0:1}
 else if(S.cid){const ks=Object.keys(TRAMAS).filter(k=>!(TRAMAS[k].mon&&S.vil&&!S.vil.mau)&&!(k==='pedido'&&S.vil)),tk=S.tr||(S.tr=sorte(ks.filter(k=>!(PREF.usT||[]).includes(k)))||sorte(ks)),T=TRAMAS[tk];S.trama=tk;
  if(!v){const G=sorte(GUARD);if(T.mon){v='o monstro';el.V=monT();ov='o'}else if(tk==='irma'){v='o Guardião';el.V='cavaleiro com capa vermelha'}else{v=G.n;el.V=G.d;vf=G.f}}
  const ds=demos(R),me=menosEu(R);c.quebra=R.v?`Eu ${R.v.e}${R.c}, bem no meio da praça. | ${act('H',R)}; M assustar ~praça; !aberto`:`Eu fiz tudo ao contrário, bem no meio da praça. | H bananeira ~contrário; M assustar ~praça; !aberto`;
  const intro=S.R||'ninguém pode olhar para trás',ab=`${cap2('nest'+(/^(vila|cidade|escola|rua)$/.test(S.onde)?'a':'e'))} ${S.onde}, ${intro}. | @${S.lugar?NOMEPRE[S.lugar]:S.onde==='escola'?'escola':'praça'}${S.ceu==='noite'?' noite':''}; ${R.a?'M '+R.a+' ~'+(R.v.inf):'M apontar'}; !aberto`,exp=R.tipo==='proibido'?`\nQuem ${R.v.p}${R.c}, ${R.k.p}. | ${act('Seu Zé',R)}; ${R.k.fx('Seu Zé')}; #erro; !medio Seu Zé`:'';
  tx=ab+exp+'\n'+ds[0].join('\n')+'\n'+ds[1].map(l=>'°'+l).join('\n')+'\n'+me.join('\n')+'\nMeu nome é '+H+'. | H acenar; !medio H\n'+D.pl+'\n'+O.pl+'\n'+T.f(c);extra=ds.slice(2,5).map(d=>[1,d.join('\n')]);tit=S.R?cap2(intro).slice(0,56):T.t;ch=T.t}
 else{const ref=H.toLowerCase()===S.her?.w.toLowerCase()?(fem?'a ':'o ')+S.her.w.toLowerCase():H;c.lc='@'+(NOMEPRE[S.lugar]||'praça').toLowerCase()+(S.ceu==='noite'?' noite':'');const vl=S.vil?sa(S.vil.f):'';c.lv='@'+(/dragao/.test(vl)?'covil do dragão':/fantasma|vampir/.test(vl)?'casa assombrada':/bruxa/.test(vl)?'pântano noite':/pirata/.test(vl)?'navio pirata noite':/polvo|tubarao|kraken/.test(vl)?'praia noite':/mumia|farao/.test(vl)?'egito':/samurai|ninja/.test(vl)?'templo oriental noite':/zumbi/.test(vl)?'cidade destruída':/palhac/.test(vl)?'circo noite':/robo|alien/.test(vl)?'nave':S.lugar&&S.lugar!=='praca'?NOMEPRE[S.lugar].toLowerCase():'caverna');
  const quem=S.her?S.her.f.replace(/\s+com\s.*$/,''):fem?'menina':'menino',ap=S.eu?`Meu nome é ${H}. | ${c.lc}; H acenar; !medio H`:sa(H)===sa(S.her?.w||'')?`Ninguém esperava muito d${fem?'ela':'ele'}. | ${c.lc}; H acenar; !medio H`:`{Ela} se chama ${H}. | ${c.lc}; H acenar; !medio H`;c.ap=ap;
  const pv=embar(PROVA.filter(x=>!(S.her&&new RegExp('(^|\\W)'+sa(S.her.w)+'(\\W|$)').test(sa(x.replace(/\|[^\n]*/g,''))))));c.prova=()=>pv.pop();extra=pv.slice(0,6).map((p,i)=>[1+(i>>1),p]);
  if(!v){const alt=S.ali;if(S.alvo==='sonho'||!S.alvo){v=S.lugar==='escritorio'||!S.alvo?'o chefe':'a Valéria';el.V=S.alvo==='sonho'&&v==='a Valéria'?'mulher com coroa':'executivo com bigode';ov=v==='a Valéria'?'a':'o'}else{v='o monstro';el.V=monT()}}
  let k=S.alvo||(S.vil?'busca':'fora');if(k==='tema'){const T=S.tema;c.E=T.E;c.foge=/\b(fog|fug)/.test(sa(T.E));c.pres=T.pres;c.pl=T.pl;c.k=T.k;c.K=cap2(T.k);c.dk2=T.dk2;c.pas=T.pas+(T.pl?'m':'');c.kp=pecaX(T.w)||(/chuva|agua|mar|rio/.test(sa(T.w))?'*agua':/fogo/.test(sa(T.w))?'*fogo':/vento/.test(sa(T.w))?'*ventania':/neve|gelo/.test(sa(T.w))?'*nevasca':/estrela|ceu/.test(sa(T.w))?'*estrelas':'*magico');el.Nico='menino com cabelo preto e roupa cinza';if(!S.vil){v='o prefeito';ov='o'}}if(k==='dote'||k==='duo'){c.quem=S.eu?'Eu':(fem?'Uma ':'Um ')+(S.her.am?S.her.w:S.her.f).replace(/\s+(com|que)\s.*$/,'');c.Y=S.dote;if(!S.vil&&k==='dote'){v='a Valéria';el.V='mulher com coroa';ov='a'}if(k==='duo'){const A=S.ali,n=A.w.toLowerCase();el.A2=A.f;c.al=(A.fem?'uma ':'um ')+n;c.al2=(A.fem?'a ':'o ')+n;c.Al=cap2(c.al2);c.ali='';v=c.al2;ov=A.fem?'a':'o'}}if(k==='dom'){const w=palX(S.dom);c.p=(N,i)=>usaX(w.x,N,i);c.quem=S.eu?'Eu':S.her?(fem?'Uma ':'Um ')+S.her.f.replace(/\s+(com|que)\s.*$/,''):H;if(!S.vil){v='o Cobrador';el.V='vampiro com chapéu e capa preta';ov='o'}el.Rex='cachorro marrom';Ox={n:w.x,g:w.f?'f':'m',m:w.x};semD=S.det?0:1;c.w=w}
  if(!S.alvo&&!S.vil&&['Terror','Aventura','Heróis'].includes(S.g)){k='busca';const z=sorte({Terror:[['a','última luz da rua','a sombra','fantasma gigante preto'],['a','risada das crianças','a bruxa','bruxa']],Aventura:[['o','sino da vila','o dragão','dragão gigante vermelho'],['a','lua','o gigante','ogro gigante']],Heróis:[['a','energia da cidade','o robô','robô gigante'],['a','cor das ruas','o vilão',monT()]]}[S.g]);S.xi=1;S.x=[z[0],z[1]];v=z[2];el.V=z[3];ov=v[0]==='a'?'a':'o'}if(k==='busca'){if(!S.x)S.xi=1,S.x=['a','cor da cidade'];const pc=pecaDe(S.x[1]);c.xv=pc?'+'+(pc==='cristal'?'cristal':NP(pc)):'*magico V';c.mot=MOTIVO.find(z=>z[0].test(sa(S.x[1])));if(/s$/.test(S.x[0]))c.mot=[c.mot[0],c.mot[1],c.mot[2].replace('{x} é de todos','{x} são de todos').replace('noite, dorme com','noite, dormem com')];c.ab=`${sorte(['Ontem','Numa terça-feira','De um dia para o outro'])}, ${S.x[0]} ${S.x[1]} sumi${/s$/.test(S.x[0])?'ram':'u'}. | @praça${/sol|luz/.test(S.x[1])?' noite':''}; M assustar ~sum; *trevas ~sum; #erro ~sum; !aberto
Quase ninguém percebeu. ${S.eu?'Eu percebi':'Só um'+(fem?'a':'')+' '+quem}. | ${c.lc}; H procurar ~percebeu; !medio H`}
  else if(k==='sonho'){c.ab=`${S.eu?'Eu sempre quis':cap2(S.her?(fem?'uma ':'um ')+quem:H)+' queria'} ${S.quer}. | ${c.lc}; H pensar; *ideia H; !medio H`}
  else{const ond={'escritorio':'arrumou emprego no escritório','escola':'se matriculou na escola','hospital':'começou a trabalhar no hospital','restaurante':'virou garçom no restaurante','cozinha':'entrou para a cozinha do palácio','nave':'foi escolhid{o} para a nave espacial','fazenda':'foi morar na fazenda'}[S.lugar]||'chegou na cidade sem avisar';c.ab=`${S.eu?'Eu':cap2(S.her?(fem?'uma ':'um ')+S.her.f.replace(/\s+com\s.*$/,''):H)} ${ond}. | ${c.lc}; H entrar ~{}; M procurar; !aberto`.replace(' ~{}','');c.mico=sorte([`Pediram um café. {H} trouxe um balde. | ${c.lc}; H mostrarobj copo ~balde; M assustar ~balde; #trombone ~balde; !aberto`,`Pediram silêncio. {H} aplaudiu o silêncio. | ${c.lc}; H aplaudir ~aplaudiu; M facepalm ~silêncio; !aberto`,`Pediram para apagar a luz. {H} soprou a lâmpada. | ${c.lc}; H cantar ~soprou; M facepalm; #grilosilencio; !aberto`])}
  tx=k==='tema'?TTEMA[S.tema.tipo](c):k==='dote'?TDOTE(c):k==='duo'?TDUO(c):k==='dom'?TDOM(c.w,c,S.dom.Y):LIVRES[k].f(c);if(c.paz)tx=tx.split('\n').filter(l=>!/socar|investida/.test(l)).join('\n');S.trama=k;tit=k==='tema'?cap2(S.tema.E.replace(/^surgi(u|ram) /,'')).slice(0,60):k==='dote'?`${H} ${S.dote}`.slice(0,60):k==='duo'?`${cap2(S.her.w)} e ${S.ali.w.toLowerCase()}`:k==='dom'?`${c.w.A} ${S.dom.x} que ${S.dom.Y}`.slice(0,60):k==='busca'?`${H} e ${S.x[0]} ${S.x[1]}`:k==='sonho'?`O sonho de ${H}`:`${H} chegou`;ch=tit;c.ref=ref}
 // tamanho: linhas opcionais saem no vídeo curto
 if(S.min<=1&&!S.longo)tx=tx.split('\n').filter(l=>l[0]!=='°').join('\n');tx=tx.replace(/^°/gm,'');extra=extra.map(([f,x])=>[f,x]);
 const vc=cap2(v),sx=x=>x.replace(/\[([^\[\]|]*)\|([^\[\]]*)\]/g,(m,a,b)=>pessoa?b:a).replace(/\{dv\}/g,v.startsWith('a ')?'da '+v.slice(2):'do '+v.slice(2)).replace(/\{vf\}/g,vf||'Ninguém sabe de onde ele veio.').replace(/\{Vc\}/g,vc).replace(/\{v\}/g,v).replace(/\{voltou\}/g,S.x&&/s$/.test(S.x[0])?'voltaram':'voltou').replace(/\{Xc\}/g,S.x?cap2(S.x.join(' ')):'').replace(/\{x\}/g,S.x?S.x.join(' '):'').replace(/\{ela\}/g,fem?'ela':'ele').replace(/\{Ela\}/g,fem?'Ela':'Ele').replace(/\{do\}/g,O.g==='f'?'da':'do').replace(/\{ov\}/g,ov).replace(/\{o\}/g,fem?'a':'o').replace(/(^|\n)([^|\n]*)/g,(m,a,b)=>a+b.replace(/\{H\}/g,c.ref||H)).replace(/\{H\}/g,H).replace(/(^|\n|[.?!] )([a-zà-ÿ])/g,(m,a,b)=>a+b.toUpperCase()).replace(/ {2,}/g,' ').replace(/ ([.,])(?= |$)/gm,'$1').replace(/ de (o|a|os|as) (?=[^|\n]*\|)/g,' d$1 ').replace(/ em (o|a|os|as) (?=[^|\n]*\|)/g,' n$1 ');
 // "@=" repete o lugar atual
 tx=sx(tx);extra=extra.map(([f,x])=>[f,sx(x)]);
 const hd=S.her?S.her.f:'';return{nova:!!nv||!!Ox,semD,tx,extra,tit,ch,el,H,fem,O:Ox||O,D,dk,v,fimK,R,hd,corO:S.corO,eu:S.eu,sx,ref:c.ref||H}})}
// capítulos sobre o objeto, para vídeos longos não esquecerem dele
const LEMBRA=p=>[[2,`Quiseram comprar ${p.O.g==='f'?'a':'o'} ${p.O.n}. | @comercio; Vendedor chamar ~comprar; H negar; !aberto
Ofereceram uma bicicleta, dois patos e um diploma. | +bicicleta; Vendedor apontar; !aberto
${p.eu?'Eu quase aceitei':cap2(p.ref)+' quase aceitou'} os patos. | +pato; H pensar ~quase; !medio H
Mas alguma coisa falou para guardar. | H guardar; #misterio ~coisa; !close H`],[3,`${p.O.g==='f'?'A':'O'} ${p.O.n} sumiu do bolso. | H procurar ~sumiu; H assustar ~bolso; #erro ~sumiu; !medio H
Um rato pequeno corria com ${p.O.g==='f'?'ela':'ele'} na boca. | Rato correr ~corria; H correr; !aberto
Foram onze quarteirões. | @cidade; H correr; Rato correr; #whoosh; !aberto
O rato devolveu. Só queria brincar. | Rato sentar ~devolveu; H rir ~brincar; *coracoes Rato; !aberto`],[2,`Uma senhora parou no meio da rua e olhou para ${/^(cicatriz|estrela|medalha|mecha branca|luva)$/.test(p.dk)?'a':'o'} ${p.D.n}. | @cidade; Senhora assustar ~olh; H parado; !aberto
Eu conheço isso, ela falou. | Senhora apontar ~conheço; !close Senhora
E saiu correndo sem explicar. | Senhora sair ~correndo; H ombros ~explicar; #whoosh ~correndo; !aberto`]];
// encontros do caminho: cada um tem um problema, uma tentativa que falha, uma saída e uma volta lá na frente
const ENCON=[
['Hipopótamo','hipopótamo','@campo; Hipopótamo sentar','um hipopótamo não saía do meio do caminho','Pedir licença não funcionou. | H chamar ~licença; Hipopótamo negar; !aberto','Aí [eu sentei|{H} sentou] do lado dele, em silêncio. | H sentar ~sent; Hipopótamo sentar; !medio H','Dez minutos depois, ele abriu espaço. Era só companhia. | Hipopótamo andar ~espaço; *coracoes Hipopótamo; !aberto','O hipopótamo trouxe outros onze. Todos em silêncio. | Hipopótamo andar; H sentar; *coracoes H; !aberto'],
['Carteiro','homem com boné azul','@cidade; Carteiro chorar','um carteiro chorava com uma carta sem endereço','A primeira porta era a errada. | +porta; H negar ~errada; #toctoc ~porta; !medio H','Na segunda, ninguém. Na terceira, uma senhora leu e sorriu. | Vovó rir ~sorriu; H joia; !aberto','A carta era para o próprio carteiro. | Carteiro assustar ~próprio; *coracoes Carteiro; !close Carteiro','O carteiro mandou uma carta. Só dizia: estou bem. | -; +presente; #ding; !aberto'],
['Robô','robô prateado','@neonnoite; Robô parado','um robô só respondia a mesma palavra: talvez','[Eu perguntei|{H} perguntou] tudo. Talvez, talvez, talvez. | H chamar ~tudo; Robô ombros; !aberto','Então [eu perguntei|{H} perguntou] se ele queria dizer outra coisa. | H apontar Robô ~outra; !medio H','Sim, ele falou. E desligou de alívio. | Robô comemorar ~sim; Robô dormir ~desligou; #ding ~sim; !close Robô','O robô aprendeu mais uma palavra. Obrigado. | Robô acenar ~obrigado; !close Robô'],
['Velho','vovô com barba','@cidade noite; Velho procurar','um velho procurava a própria sombra','[Eu olhei|{H} olhou] embaixo de tudo. Nada. | H procurar ~olh; H ombros ~nada; !medio H','A sombra estava atrás dele o tempo todo, com vergonha. | Velho assustar ~atrás; *fumaca Velho; !aberto','Eles fizeram as pazes na calçada. | Velho rir ~pazes; H joia; !aberto','A sombra do velho passou acenando. Sozinha. | *trevas; Velho acenar ~acenando; !aberto'],
['Cabra','cabra branca','@campo; Cabra saltitar','uma cabra cobrava pedágio em piadas','A primeira piada foi tão ruim que ela cobrou em dobro. | H apontar ~piada; Cabra negar ~dobro; #tadum ~dobro; !aberto','A segunda foi pior. Ela riu de pena. | H ombros ~pior; Cabra rir ~riu; !medio Cabra','E deixou passar, com desconto. | Cabra acenar; H andar ~passar; !aberto','A cabra ainda conta aquela piada. Mais mal contada. | Cabra rir; #tadum; !medio Cabra'],
['Menina do Balão','menina com vestido amarelo','@parquinho; Menina do Balão chorar; +baloes','uma menina soltou o balão sem querer','[Eu pulei|{H} pulou] o mais alto que [deu|deu]. Faltou um dedo. | H pular ~pul; H cair ~dedo; #boing ~pul; !aberto','Então [eu ensinei|{H} ensinou] a menina a dar tchau. | H acenar ~tchau; Menina do Balão acenar ~tchau; !aberto','O balão subiu contente. Ela também. | Menina do Balão pular ~também; +baloes; !medio Menina do Balão','O balão ainda está subindo. Mandou lembranças. | -; +baloes; *estrelas; !aberto'],
['Gigante','ogro gigante verde','@floresta; Gigante espirrar','um gigante espirrava, e as árvores caíam','[Eu ofereci|{H} ofereceu] um lenço. Coube em um dedo. | H mostrarobj ~lenço; Gigante negar; !aberto','A solução foi uma cortina de teatro. | +bandeira; Gigante espirrar ~teatro; #vento ~teatro; !aberto','Obrigado, ele cochichou. E uma árvore caiu. | Gigante vergonha ~cochichou; #grave ~caiu; !medio Gigante','O gigante espirrou de novo. O vento veio a favor. | Gigante espirrar ~espirrou; *ventania ~vento; H correr; !aberto'],
['Relojoeiro','vovô com óculos','@loja; Relojoeiro procurar; +relogio','um relojoeiro tinha perdido uma terça-feira','Embaixo do balcão só tinha quarta. | H procurar ~balcão; H ombros ~quarta; !medio H','A terça estava dentro de um calendário velho, dormindo. | +lousa; H apontar ~calendário; !aberto','Ele ficou tão feliz que viveu ela duas vezes. | Relojoeiro comemorar ~feliz; *confete; !medio Relojoeiro','Naquela semana, teve duas terças. Ninguém reclamou. | M comemorar; #ding ~duas; !aberto'],
['Fantasma','fantasma','@cemiterio noite; Fantasma chorar','um fantasma tinha medo de gente','[Eu falei|{H} falou] oi. Ele atravessou a parede errada. | H acenar ~oi; Fantasma assustar ~atravessou; !aberto','Então [eu fechei|{H} fechou] os olhos, e ele chegou mais perto. | H dormir ~olhos; Fantasma andar ~perto; !medio H','Até que gente não é tão feia, ele falou. | Fantasma rir ~feia; H facepalm ~feia; #tadum; !medio Fantasma','O fantasma contou para os amigos que conhece gente. Ninguém acreditou. | Fantasma apontar; Fantasma ombros ~ninguém; !medio Fantasma'],
['Pirata','pirata','@praia; Pirata bracoscruzados; +barco','um pirata tinha enjoo de mar','Remédio, limão, promessa. Nada segurou. | Pirata cambalear ~nada; H ombros; !aberto','A saída foi encher o barco de terra. | +barco; H cavar ~terra; !aberto','Ele planta alface até hoje, no convés. | Pirata comemorar ~alface; !medio Pirata','O pirata mandou uma alface pelo correio. | -; +caixa; #ding ~alface; !aberto'],
['Gato','gato preto','@cidade noite; Gato sentar','um gato vendia noites usadas','[Eu ofereci|{H} ofereceu] duas moedas. Ele nem olhou. | H mostrarobj ~moedas; Gato negar ~olh; #moeda ~moedas; !aberto','Um carinho atrás da orelha fechou o negócio. | H agachar ~carinho; *coracoes Gato ~carinho; !aberto','A noite veio com uma estrela a mais. | *estrelas ~estrela; H comemorar; !aberto','O gato quer a estrela de volta. Aceita outro carinho. | Gato sentar; *estrelas ~estrela; !close Gato'],
['Professora','professora com óculos','@escola; Professora surtar','uma professora tinha perdido a letra R da turma','[Eu gritei|{H} gritou] rrr no corredor. Só o cachorro respondeu. | H surtar ~grit; #latido ~cachorro; !medio H','O R estava preso na porta. Rangendo. | +porta; H apontar ~porta; #porta ~rangendo; !aberto','A turma leu a palavra mais difícil do ano. Arroz. | M comemorar ~arroz; Professora chorar ~arroz; !aberto','A turma agora perdeu a letra L. Foi de propósito. | M rir; Professora facepalm; !aberto'],
['Dona do Farol','vovó com capa azul','@praia noite; Dona do Farol acenar; +farol','a dona do farol acendia a luz para um barco que nunca vinha','Olhar o mar a noite toda não trouxe barco nenhum. | H procurar ~olhar; H ombros; !medio H','[Eu virei|{H} virou] a luz para a terra. | H apontar ~terra; *luzdivina ~terra; !aberto','O capitão morava na rua de trás, com medo de bater. | Capitão vergonha ~medo; Dona do Farol chorar ~bater; *coracoes; !aberto','O farol agora pisca duas vezes. É boa noite. | -; +farol; *luzdivina; !aberto'],
['Caranguejo','caranguejo vermelho','@praia; Caranguejo andar','um caranguejo ensinava todo mundo a andar de lado','[Eu tentei|{H} tentou] ir reto. Foi reprovad{o}. | H andar ~reto; Caranguejo negar ~reprovado; #erro ~reprovado; !aberto','De lado, [eu vi|{H} viu] uma passagem que ninguém de frente vê. | H moonwalk ~lado; H assustar ~passagem; #misterio; !medio H','Aula dada, falou o caranguejo. E saiu. De frente. | Caranguejo sair ~frente; H assustar ~frente; #tadum ~frente; !aberto','O caranguejo abriu uma escola. As portas são muito estreitas. | Caranguejo comemorar; +porta; !aberto'],
['Cozinheiro','cozinheiro','@cozinha; Cozinheiro chorar','um cozinheiro só fazia sopa com gosto de segunda-feira','Mais sal deu gosto de reunião. | +fogao; H facepalm ~reunião; !medio H','Faltava convidar alguém para comer junto. | H apontar ~alguém; M andar ~junto; !aberto','A sopa ficou com gosto de férias. | Cozinheiro comemorar ~férias; *confete ~férias; !aberto','O cozinheiro guardou um prato. Gosto de feriado. | -; +fogao; #ding ~feriado; !aberto'],
['Estátua','homem cinza','@castelo; Estátua parado','uma estátua piscou','Ninguém mais viu. Claro. | M negar ~ninguém; H facepalm ~claro; !aberto','[Eu fiquei|{H} ficou] parad{o} também, por uma hora. | H parado; ^H 60:00; !medio H','Finalmente, ela falou. Alguém que sabe conversar. | Estátua rir ~conversar; ^-; !close Estátua','A estátua mudou de pose. Foi um aceno. | Estátua acenar ~aceno; !medio Estátua'],
['Sapo','sapo verde','@floresta noite; Sapo cantar','um sapo cantava ópera, e o lago inteiro tapava o ouvido','Pedir para parar só trouxe o segundo ato. | H negar ~parar; Sapo cantar ~segundo; !aberto','[Eu bati|{H} bateu] palma no lugar certo. Ele ouviu o ritmo. | H aplaudir ~palma; Sapo dancar ~ritmo; #plateia ~palma; !aberto','Descobriram um ótimo baterista. | Sapo comemorar ~baterista; #rufar ~baterista; !medio Sapo','O sapo está em turnê. Toca só em poça. | Sapo cantar; *agua Sapo; !medio Sapo'],
['Cavaleiro','cavaleiro','@castelo; Cavaleiro bracoscruzados','um cavaleiro guardava uma porta sem parede','Dar a volta era proibido. Estava no regulamento. | +porta; Cavaleiro negar ~proibido; H facepalm ~regulamento; !aberto','[Eu bati|{H} bateu] na porta com educação. | +porta; H chamar ~porta; #toctoc ~porta; !aberto','Quinze anos esperando, ele falou. E abriu chorando. | Cavaleiro chorar ~chorando; #porta ~abriu; !medio Cavaleiro','O cavaleiro ganhou uma parede. Ele fez uma festa. | Cavaleiro comemorar ~festa; *confete ~festa; !aberto']];
const LIGL={busca:['Mais adiante,','Na curva seguinte,','Depois da ponte,','No segundo dia,','Perto dali,','Quando a estrada acabou,','Do outro lado do rio,','Antes de escurecer,','Seguindo o mapa ao contrário,','Bem no meio do nada,','No terceiro dia,','Um pouco depois,','Onde o vento faz a curva,','Na última placa,','Já bem longe de casa,','No quarto dia,','Pelo atalho,','Sem aviso,'],
 sonho:['No caminho do treino,','Na segunda-feira,','No dia seguinte,','Voltando para casa,','Na terça,','Num dia de folga,','Procurando um conselho,','Na quarta,','Antes do treino,','Num atalho novo,','Na quinta,','Um pouco depois,','Bem na hora do ensaio,','Na sexta,','No sábado,','Sem aviso,','No domingo,','Na semana final,'],
 fora:['Na segunda-feira,','No caminho do trabalho,','Na terça,','Na hora do almoço,','Num recado urgente,','Na quarta,','Voltando para casa,','No dia seguinte,','Na quinta,','Numa entrega,','No intervalo,','Na sexta,','Fazendo hora extra,','Um pouco depois,','No sábado,','Sem aviso,','No domingo,','Na semana seguinte,']};
function encontros(tr,el,pes,fora){const lg=[...(LIGL[tr]||LIGL.busca)],n=lg.length,l=embar(ENCON.filter(e=>!fora.includes(sa(e[0])))),ida=[],volta=[];l.forEach(([nm,d,dir,ab,f1,f2,f3,cb],i)=>{ida.push([i<n*.4?1:2,lg[i%n]+' '+ab+'. | '+dir+'; H andar; !aberto\n'+f1+'\n'+f2+'\n'+f3,nm,d]);volta.push([3,cb,nm,d])});return{ida:ida.map(e=>[e[0],pes(e[1]),e[2],e[3]]),volta:volta.map(e=>[e[0],pes(e[1]),e[2],e[3]])}}
function confere(){// revisor: o que foi plantado voltou?
 const s=P.spec;if(!s)return null;const n=x=>P.cenas.findIndex((c,i)=>i>=x.a&&x.r.test(sa(c.eventos[0].texto))),ac=k=>{const r=new RegExp(k),l=[];P.cenas.forEach((c,i)=>{if(r.test(sa(c.eventos[0].texto)))l.push(i+1)});return l};return{o:ac(sa(s.on).split(' ')[0].slice(0,6)),d:ac(sa(s.dn).split(' ')[0].slice(0,6))}}
// o que foi roubado some da imagem até voltar
function somePerdido(S){if(S.cid||!S.x)return;const x=sa(S.x[1]),cor=/\bcor(es)?\b/.test(x),sol=/^(sol|dia|luz do sol|luz)\b/.test(x),tx=c=>sa(c.eventos[0].texto),w=x.split(' ')[0].replace(/s$/,''),cs=P.cenas;if(!cor&&!sol)return;let f=cs.findIndex((c,i)=>i>5&&tx(c).includes(w)&&/volt|devolv/.test(tx(c)));if(f<0)f=cs.length-3;cs.slice(0,f).forEach((c,i)=>{if(cor){if(i>0)c.filtro='preto e branco'}else if(['dia','tarde','manhã','amanhecer'].includes(c.cenario.ceu)&&(i>0||cs.length))c.cenario={...c.cenario,ceu:'noite'}})}
function criaEnredo(S){refsAntes(S);maisFiel(S);const p=planeja(S),alvo=S.min*60;let tx=p.tx;if(S.min>1){const[a,b]=tx.split(/\n###\n/);let mid=[],t=segN(a+'\n'+b);const ex=[...p.extra,...(p.serio?[]:LEMBRA(p)).slice(p.nova&&!p.O?3:0,p.semD?2:3)].sort((x,y)=>x[0]-y[0]);for(const e of ex){const d=segN(e[1])-1.3;if(t+d>alvo+4)break;mid.push(e[1]);t+=d}if(!p.serio&&(!S.cid||S.min>4||p.nova)){const en=encontros(S.cid?'fora':S.trama,p.el,p.sx,[sa(p.H),...Object.values(p.el).map(x=>sa(x).split(' ')[0]),...(S.her?[sa(S.her.w)]:[])]),jun=[];let k=0;while(t<alvo-8&&k<en.ida.length){const e=en.ida[k],q=en.volta[k];jun.push(e);t+=segN(e[1])-1.3;p.el[e[2]]=e[3];if(t<alvo-4&&(k%2||S.min>5)){jun.push(q);t+=segN(q[1])-1.3}k++}mid=[...mid,...jun.sort((x,y)=>x[0]-y[0]).map(e=>e[1])]}tx=a+'\n'+mid.join('\n')+'\n###\n'+b;if(!S.cid)tx=tx.replace('\n###\n','\n')}
 const el={...p.el,'Vó':'vovó','Bode':'cabra cinza com chifres'};tx=poeAcaoN(tx,S,p);criaNarrado(tx,{min:S.cid?S.min:1,estilo:S.est||undefined,titulo:p.tit,musica:S.g==='Comédia'?'alegre':'suspense',elenco:el,heroi:p.H,modeloH:p.fem?'Menina':'Menino',descH:(p.hd||'').replace(/guarda-?\s?chuva(?! fechado)/i,'guarda-chuva fechado'),detH:p.semD?'nenhum':p.dk,corO:p.corO,formato:S.vert?'9:16':'16:9'});somePerdido(S);refsDepois(S);P.alvoMin=S.min;P.spec={nova:p.nova,k:S.trama,S:JSON.parse(JSON.stringify(S)),on:p.O.n,dn:p.D.n,m:p.O.m};PREF.usO=[...(PREF.usO||[]),S.obj_].filter(Boolean).slice(-8);PREF.usD=[...(PREF.usD||[]),S.det_].filter(Boolean).slice(-4);PREF.usT=[...(PREF.usT||[]),S.trama||S.tr].filter(Boolean).slice(-2);salvaPref();mudou();return p}
function respEnredo(S,p,ini){const c=confere(),e=[],cf=confereP(S);if(S.cid)e.push('a ideia: '+(S.R||'').replace(/^./,z=>z.toLowerCase()));if(S.dom)e.push(`${S.dom.x} que ${S.dom.Y}`);if(S.vil)e.push('vilão: '+S.vil.f);if(S.her&&S.her.f)e.push('herói: '+S.her.f);if(S.obj||S.objL)e.push('objeto: '+p.O.n);if(S.det)e.push('detalhe: '+p.D.n);if(S.x&&!S.xi)e.push('objetivo: '+S.x.join(' '));if(S.quer)e.push('sonho: '+S.quer);if(REFS.length)e.push('imagens: '+resumoRefs());if(S.lugar)e.push('lugar: '+NOMEPRE[S.lugar].toLowerCase());if(S.fim)e.push('final '+({feliz:'feliz',triste:'triste',virada:'com reviravolta'})[S.fim]);
 const l=x=>x.length>4?[...x.slice(0,2),...x.slice(-2)]:x,r=respN(`${ini||'Criei'} **${p.tit}**.`,[...(REFS.length?['**Imagens usadas:** '+resumoRefs()+'.']:[]),...(cf.length?[textoConf(cf)]:[]),...(cf.some(x=>!x.ok)&&!iaOk()?['O que tem ✗ o criador do app não soube encaixar. Com a **IA grátis** ligada, ela lê o pedido inteiro.']:[]),...(p.nova&&p.semD?[]:[1]).map(()=>`**O que volta na história:** ${p.O.g==='f'?'a':'o'} ${p.O.n} (cortes ${l(c.o).join(', ')})${c.d.length?` e ${p.D.a} (cortes ${l(c.d).join(', ')})`:''}.`),`Duração: ${fmtD(durTotal(P))}.${S.min*60-durTotal(P)>40?' Parei aqui para não repetir ideias; use **Continuar em outra parte** para seguir.':''}`]);r.s=[...r.s.filter(x=>x.f==='voznarr'),{r:'Final feliz',e:{fim:'feliz'}},{r:'Final triste',e:{fim:'triste'}},{r:'Final com reviravolta',e:{fim:'virada'}},p.nova?{r:'Outra trama, mesma ideia',e:{tr:1}}:{r:'Trocar o objeto',e:{obj:1}},...(iaOk()?[]:[{r:'✨ Ligar IA grátis',f:'ligaia'}]),...r.s.filter(x=>x.f!=='voznarr')].filter(x=>!(x.e&&x.e.fim===p.fimK));return r}
// muda um elemento e mantém o resto da história
const tiraObj=S=>{const n=sa(P.spec.on).split(' ')[0];if(S.her)S.her.f=S.her.f.split(/(?= com | e (?=um|com))/).filter((x,i)=>!i||!sa(x).includes(n)).join('')};
function refazCom(m){const S=P.spec.S;if(m.tr===1){for(const k of['tr','tr3','seed','fim_','trama'])delete S[k];const p=criaEnredo(S);return respEnredo(S,p,'Fiz outra trama com a mesma ideia:')}if(m.obj===1){delete S.obj;delete S.objL;const a=S.obj_;tiraObj(S);S.obj_=sorteiaObj([...Object.keys(OBJ).filter(k=>k===a||k===P.spec.m||OBJ[k].n===P.spec.on)])}else{if(m.vil&&S.vil)S.txt=(S.txt||'').replace(new RegExp(S.vil.w.replace(/[^\wà-ÿ-]/g,''),'gi'),'');if((m.obj||m.objL)&&P.spec.on)S.txt=(S.txt||'').replace(new RegExp(P.spec.on.split(' ')[0].replace(/[^\wà-ÿ-]/g,''),'gi'),'');Object.assign(S,m)}if(m.obj&&m.obj!==1){delete S.objL}if(m.obj||m.objL)tiraObj(S);if(m.objL)delete S.obj;const p=criaEnredo(S);return respEnredo(S,p,'Refiz')}
function mudaEnredo(txt,t){if(!P.spec||t.length>140)return null;const f=/final\b.*\b(triste)|termin\w+ triste/.test(t)?'triste':/final\b.*\bfeliz|termin\w+ bem/.test(t)?'feliz':/final\b.*(reviravolta|surpre|inesperad|chocante|diferente|outro)|outro final|mude o final/.test(t)?'virada':null;if(f)return refazCom({fim:f});
 if(/^(mud\w+|tro[cq]\w+|us[ae]) (para|por)? ?(um|uma|o|a) /.test(t)&&!/vilao|heroi|cena|fundo|cenario|estilo|musica|voz/.test(t)){const x=lePedido('Ele tem '+txt.replace(/^\S+ (?:para |por )?/i,''));if(x.obj||x.objL)return refazCom(x.obj?{obj:x.obj}:{objL:x.objL})}
 const vb=/\b(tro[cq]\w*|mud\w+|em vez d\w+|us[ae]|coloque|colo[cq]\w+|quero que)\b/.test(t);if(!vb)return null;if(/\b(vilao|inimigo|monstro|antagonista)\b.*\b(por|para|seja|ser)\b/.test(t)){const q=txt.split(/\b(?:por|para|seja|ser)\b/i).pop().trim().replace(/[.!]+$/,'').replace(/^(o|a)\s+/i,m=>/a/i.test(m)?'uma ':'um ').replace(/^(?!uma? )/,'um '),x=lePedido(q),w=q.replace(/^uma? /i,''),v=x.vil||x.her||{f:w,w:w.split(' ')[0],fem:/^uma/i.test(q)};if(v)return refazCom({vil:{...v,mau:true}})}
 if(/\b(objeto|guarda-?chuva|relogio|chave|apito|lanterna|livro|lapis|espelho|pastel|flor)\b/.test(t)){const x=lePedido('ele tem '+txt.split(/\b(?:por|para)\b/i).pop());if(x.obj||x.objL)return refazCom(x.obj?{obj:x.obj}:{objL:x.objL});if(/outro objeto|objeto diferente/.test(t))return refazCom({obj:1})}
 const x=lePedido(txt);if(/\b(detalhe|marca|aparencia)\b/.test(t)&&x.det)return refazCom({det:x.det});return null}

// histórias com falas também ganham um objeto que volta
function plantaFalas(a,op){const l=a.texto.split('\n'),A=(a.texto.match(/^([A-ZÀ-Ý][\wÀ-ÿ-]+) entra/m)||[])[1];if(!A)return a;const S=lePedido(op.livre||''),O=S.objL?{n:S.objL.n,g:S.objL.g,m:S.objL.n,q:'que quase ninguém sabe usar'}:OBJ[S.obj]||sorte(Object.entries(OBJ).filter(([k,o])=>!OBJ_SOPEDIDO.has(k)&&OP.mao.includes(o.m)).map(x=>x[1])),o=O.g==='f'?'a':'o',i=l.findIndex(x=>x.startsWith(A+' entra')),cs=l.map((x,k)=>/^\s*cena/i.test(x)?k:-1).filter(k=>k>=0),u=cs.at(-1);if(i<0||cs.length<2||u<=i)return a;l.splice(u+1,0,`${A}: Espera! ${cap2(o)} ${O.n}!`,`${A} mostra ${o} ${O.m==='flauta'?'flauta':O.n}.`,'Brilhos.');l.splice(i+1,0,`${A}: Trouxe ${o==='a'?'a minha':'o meu'} ${O.n} ${O.q}. Vai que serve.`);return{...a,texto:l.join('\n')}}
