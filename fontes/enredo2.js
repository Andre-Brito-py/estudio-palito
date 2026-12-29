// ===== MAIS OBJETOS DE HISTÓRIA =====
// o relógio só aparece quando a pessoa pede
const OBJ_SOPEDIDO=new Set(['relogio']);
const sorteiaObj=ex=>{const l=Object.keys(OBJ).filter(k=>!OBJ_SOPEDIDO.has(k)&&!(ex||[]).includes(k));return sorte(l.length?l:Object.keys(OBJ).filter(k=>!OBJ_SOPEDIDO.has(k)))};
Object.assign(OBJ,{
'sino':{m:'sino',n:'sino',g:'m',q:'que só toca quando quer',pl:`[Eu achei|{H} achou] um sino que só toca quando quer. | H mostrarobj sino ~sino; !medio H
Tocou uma vez no enterro do peixe do vizinho. | M assustar ~tocou; #sino ~tocou; !aberto`,fa:`[Eu balancei|{H} balançou] o sino com as duas mãos. | H mostrarobj sino ~balan; !close H
Nada. Só uma mosca reclamou. | H ombros ~nada; #grilosilencio ~nada; !medio H`,parar:`O sino tocou sozinho, baixinho. | H assustar ~sozinho; #sino ~tocou; !close H
{Vc} parou, como quem ouve a mãe chamar para jantar. | V parado ~parou; *notas V ~ouve; !medio V
E sentou no chão, com saudade. | V sentar ~sentou; !close V`,abrir:`O sino tocou, e a parede respondeu com outro sino. | H mostrarobj sino ~sino; #sino ~tocou; *ondasonora H ~respondeu; !medio H
Atrás do segundo sino, tinha uma passagem. | +porta; H assustar ~passagem`,achar:`O sino vibrou no bolso. | H assustar ~vibrou; *notas H ~vibrou; !close H
Mais forte para a direita. | H apontar ~direita; H andar ~direita; !medio H`,ec:`O sino ainda só toca quando quer. Hoje, quis. | H mostrarobj sino ~quis; #sino ~quis; H rir; !medio H`},
'mapa':{m:'mapa',n:'mapa',g:'m',q:'de um lugar que não existe',pl:`[Eu ganhei|{H} ganhou] o mapa de um lugar que não existe. | H mostrarobj mapa ~mapa; !medio H
[Eu já procurei|{Ela} já procurou] em três atlas e em uma padaria. | H procurar ~procur; !aberto`,fa:`[Eu segui|{H} seguiu] o mapa, e fui[| ] parar dentro de um lago. | H andar ~segui; *agua H ~lago; !medio H
O lago não estava no mapa. | H ombros ~mapa; !close H`,parar:`O desenho do mapa mudou, bem na [minha|] mão. | H mostrarobj mapa ~mapa; *magico H ~mudou; !close H
O lugar que não existia era o lugar {dv}. | H assustar ~lugar; V parado; !aberto
{Vc} olhou o papel, e reconheceu a própria casa. | V parado ~reconheceu; *luzdivina V ~casa; !medio V`,abrir:`O mapa acabava em uma linha pontilhada, no meio da parede. | H mostrarobj mapa ~mapa; !medio H
[Eu dobrei|{H} dobrou] a parede ali, e ela abriu. | +porta; *magico H ~abriu; H empurrar ~dobr`,achar:`Apareceu um xis novo no mapa. | H mostrarobj mapa ~xis; #ding ~xis; !close H
Bem embaixo {dv}. | V procurar ~embaixo; !medio V`,ec:`O lugar do mapa agora existe. Fica [na minha|na] rua. | H mostrarobj mapa ~existe; !medio H`},
'ioio':{m:'ioiô',n:'ioiô',g:'m',q:'que desce e demora três dias para subir',pl:`[Eu tenho|{H} tem] um ioiô que desce e demora três dias para subir. | H mostrarobj ioiô ~ioiô; !medio H
Ninguém brinca duas vezes com ele. | M negar ~ninguém; !aberto`,fa:`[Eu joguei|{H} jogou] o ioiô para impressionar todo mundo. | H mostrarobj ioiô ~jog; !medio H
Todo mundo foi embora antes de ele voltar. | M sair ~embora; H facepalm ~voltar; !aberto`,parar:`Foi a hora em que o ioiô resolveu subir. | H assustar ~subir; !close H
Voltou com três dias de força acumulada. | H mostrarobj ioiô ~força; *ventania; #whoosh ~voltou; !medio H
E acertou {v} bem no queixo. | V levargolpe ~acertou; *pow V ~queixo; !aberto`,abrir:`O ioiô desceu por uma fresta, e bateu em alguma coisa oca. | H mostrarobj ioiô ~desceu; #toctoc ~bateu; !medio H
Tinha uma porta no chão. | +porta; H assustar ~porta`,achar:`O ioiô parou no meio do ar, esticado para um lado. | H mostrarobj ioiô ~parou; *magico H ~esticado; !close H
[Eu fui|{H} foi] atrás da corda. | H andar ~atrás; !medio H`,ec:`O ioiô desceu de novo hoje cedo. Sexta ele volta. | H mostrarobj ioiô ~desceu; H joia ~sexta; !medio H`},
'violino':{m:'violino',n:'violino',g:'m',q:'com uma corda só',pl:`[Eu toco|{H} toca] um violino de uma corda só. | H mostrarobj violino ~violino; *notas H ~corda; !medio H
Só sai uma nota. Os gatos do bairro não perdoam. | Gato assustar ~gatos; *notas ~nota; !aberto`,fa:`[Eu dei|{H} deu] um concerto na praça. | @praça; H mostrarobj violino; M parado; *notas H ~concerto; !aberto
Durou uma nota. O aplauso, meia. | M aplaudir ~aplauso; H reverencia ~aplauso; !aberto`,parar:`[Eu toquei|{H} tocou] a única nota que sabia. | H mostrarobj violino ~nota; *notas H ~nota; #violino ~nota; !close H
Era a nota que faltava na música {dv}. | V assustar ~faltava; *ondasonora H ~nota; !aberto
{Vc} fechou os olhos e começou a dançar. | V dancar ~dançar; !medio V`,abrir:`[Eu toquei|{H} tocou] a nota na frente da parede de vidro. | H mostrarobj violino ~nota; #violino ~nota; !medio H
O vidro não aguentou a crítica. | *vidro ~vidro; H assustar ~aguentou; #vidro ~vidro; !aberto`,achar:`A corda do violino vibrou sem ninguém tocar. | H mostrarobj violino ~vibrou; *notas H ~vibrou; !close H
Alguém, em algum lugar, tocava a mesma nota. | H procurar ~lugar; !medio H`,ec:`Agora são duas cordas. Os gatos pediram transferência. | H mostrarobj violino ~cordas; Gato sair ~transferência; !aberto`},
'cofrinho':{m:'cofrinho',n:'cofrinho',g:'m',q:'que não devolve nada',pl:`[Eu tenho|{H} tem] um cofrinho que engole moeda e não devolve. | H mostrarobj cofrinho ~cofrinho; *dinheiro H ~moeda; !medio H
Uma vez engoliu a conta de luz. A família agradeceu. | Mãe comemorar ~agradeceu; !medio Mãe`,fa:`[Eu sacudi|{H} sacudiu] o cofrinho para comprar um lanche. | H mostrarobj cofrinho ~sacudi; !medio H
Caiu um botão e um pedido de desculpas. | H facepalm ~botão; #moeda ~caiu; !close H`,parar:`O cofrinho abriu a boca, na frente {dv}. | H mostrarobj cofrinho ~abriu; V assustar ~frente; !aberto
E engoliu a raiva inteira, de uma vez só. | *vortice V ~engoliu; V encolher ~raiva; #pop ~engoliu; !medio V
{Vc} ficou sem saber o que fazer com as mãos. | V ombros ~mãos; !close V`,abrir:`Pela primeira vez, o cofrinho cuspiu alguma coisa. | H mostrarobj cofrinho ~cuspiu; #pop ~cuspiu; !close H
Era a maçaneta que faltava na porta. | +porta; H empurrar ~maçaneta; #porta ~porta`,achar:`O cofrinho virou o focinho sozinho. | H mostrarobj cofrinho ~virou; *interrogacao H ~sozinho; !close H
Ele fareja o que é dos outros. | H andar ~fareja; !medio H`,ec:`O cofrinho continua sem devolver nada. Mas agora ele ronca. | H mostrarobj cofrinho ~ronca; H rir ~ronca; !medio H`},
'semente':{m:'semente',n:'semente',g:'f',q:'que ninguém sabe do que é',pl:`[Eu guardo|{H} guarda] uma semente que ninguém sabe do que é. | H mostrarobj semente ~semente; !close H
O homem da feira deu de ombros. E baixou o preço. | @feira; Tião ombros ~ombros; H ombros; !aberto`,fa:`[Eu plantei|{H} plantou] a semente em um copo de iogurte. | H cavar ~plant; !medio H
Nasceu um iogurte. | H assustar ~nasceu; #pop ~nasceu; !close H`,parar:`A semente caiu no chão, bem no meio da briga. | H assustar ~caiu; #pop ~caiu; !aberto
Cresceu uma árvore em dois segundos. | +árvore; *magico ~cresceu; *tremor ~cresceu; !distante
{Vc} ficou preso lá em cima, com uma vista linda. | V levitar ~preso; !aberto`,abrir:`[Eu enfiei|{H} enfiou] a semente na rachadura da parede. | H empurrar ~enfi; !medio H
A raiz fez o resto. | *rachadura ~raiz; *estilhacos ~resto; H assustar ~resto; !aberto`,achar:`Brotou uma folhinha na semente. | H mostrarobj muda de planta ~brotou; #brilho ~brotou; !close H
Ela virava para um lado só. | H apontar ~lado; !medio H`,ec:`A árvore ainda está lá. Dá iogurte em março. | +árvore; H acenar ~árvore; !aberto`},
'bussola':{m:'bússola',n:'bússola',g:'f',q:'que não aponta para o norte',pl:`[Eu uso|{H} usa] uma bússola que não aponta para o norte. | H mostrarobj bússola ~bússola; !medio H
Ela aponta para a pessoa mais teimosa por perto. | Vó bracoscruzados ~teimosa; H apontar ~teimosa; !grupo`,fa:`[Eu perguntei|{H} perguntou] o caminho para a bússola. | H mostrarobj bússola ~caminho; !close H
Ela apontou de volta para [mim|{H}]. | H assustar ~apontou; *exclamacao H ~volta; !medio H`,parar:`A bússola girou, girou, e parou {ov=='a'?'nela':'nele'}. | H mostrarobj bússola ~girou; *vortice H ~girou; !close H
Não era o mais forte. Era o mais teimoso. | V bracoscruzados ~teimoso; !medio V
[Eu sentei|{H} sentou] do lado, e esperou[|] a teimosia passar. | H sentar ~lado; V sentar ~passar; !grupo`,abrir:`A bússola apontou para baixo. | H mostrarobj bússola ~baixo; !close H
Tinha um alçapão embaixo do tapete. | +porta; H assustar ~alçapão; #porta ~alçapão`,achar:`O ponteiro da bússola parou de tremer. | H mostrarobj bússola ~parou; *magico H ~parou; !close H
Pela primeira vez, tinha certeza. | H apontar ~certeza; !medio H`,ec:`Hoje a bússola aponta para [mim|{H}] o dia inteiro. | H mostrarobj bússola ~aponta; H rir ~inteiro; !medio H`}});
// frases que dependiam de gênero ficam neutras
OBJ.bussola.parar=OBJ.bussola.parar.replace(/ \{ov=='a'\?'nela':'nele'\}/,' bem na direção {dv}').replace('[Eu sentei|{H} sentou] do lado, e esperou[|] a teimosia passar.','[Eu sentei|{H} sentou] do lado, até a teimosia passar.');
OBJ.mapa.fa=OBJ.mapa.fa.replace('[Eu segui|{H} seguiu] o mapa, e fui[| ] parar dentro de um lago.','O mapa mandou seguir reto. Reto era um lago.').replace('H andar ~segui','H andar ~seguir').replace('O lago não estava no mapa.','Isso o mapa não avisou.').replace('H ombros ~mapa','H ombros ~avisou');
OBJ.mapa.parar=OBJ.mapa.parar.replace('mudou, bem na [minha|] mão.','mudou sozinho.').replace('H mostrarobj mapa ~mapa','H mostrarobj mapa ~desenho');
OBJ.mapa.ec=OBJ.mapa.ec.replace('Fica [na minha|na] rua.','Fica aqui perto.');

// o estilo pedido vale para o visual e não entra na história
{const RX=/[,.;]?\s*\b(?:(?:em|no|com|num|e)\s+)?(?:o\s+)?(?:estilo|visual|jeito)(?:\s+(?:de|do))?\s+(?:roblox|blocos?|minecraft|palito|cartum|cartoon|massinha|fofinho|quadrinhos?|gibi|anime|pixar|3d|2d)\b/gi,l0=lePedido;lePedido=function(txt){const q=txt.replace(RX,'').trim(),S=l0(q.length>5?q:txt);S.est=S.est||estiloDe(sa(txt));return S}}
