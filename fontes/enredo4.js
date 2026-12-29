// ===== A HISTÓRIA É SOBRE O PEDIDO: tramas por tipo de acontecimento, com as palavras da pessoa no centro =====
// {Ec} frase do pedido; {k}/{Kc}/{dk} coisa principal; {kp} como ela aparece na cena; {L}/{Lc} outra pessoa
Object.assign(TS,{
construir:c=>`{Ec}. | {lc}; H andar; !distante aproxima
Começou com um desenho no caderno. | @quarto; H escrever ~desenho; !medio H
Faltava tudo: material, espaço e dinheiro. | {lc}; H procurar ~faltava; H ombros ~dinheiro; !aberto
O vizinho olhava por cima do muro. | {lc}; +muro; Vizinho bracoscruzados ~olhava; !medio Vizinho
Isso não vai dar certo, ele falou. | Vizinho negar ~certo; H parado; !aberto
Na primeira tentativa, {k} desmontou. | {lc}; *poeira ~desmontou; *tremor ~desmontou; H assustar ~desmontou; !aberto
Na segunda, também. | {lc}; *poeira ~também; H facepalm ~também; !medio H
{H} ficou olhando as peças no chão até escurecer. | {lc} noite; H sentar ~olhando; :H triste; !distante aproxima
Aí o vizinho pulou o muro. | {lc} noite; Vizinho pular ~pulou; H assustar ~pulou; !aberto
Não falou nada. Só segurou de um lado. | Vizinho empurrar ~segurou; H empurrar ~lado; !aberto
Eu tentei fazer isso quando era pequeno, disse depois. | Vizinho sentar; H sentar; :Vizinho triste; !medio Vizinho
Nunca terminei. | Vizinho negar ~nunca; !close Vizinho aproxima
No outro dia, vieram ele e a rua inteira. | {lc} manhã; M entrar ~rua; H assustar ~vieram; !aberto
Cada um trouxe uma coisa que estava sobrando. | {lc}; +caixa; M andar ~trouxe; !aberto direita
E {k} ficou pront{ko}. | {lc} tarde; {kp}; M aplaudir ~pront; H comemorar ~pront; !aberto
Ninguém teve coragem de chegar perto. | {lc}; {kp}; M parado; :H medo; !distante
{H} respirou fundo e foi. | {kp}; H andar ~foi; :H determinado; !medio H aproxima
Funcionou. | {kp}; *luzdivina ~funcionou; *estrelas ~funcionou; M comemorar ~funcionou; !aberto orbita
O vizinho chorou. Disse que era poeira. | Vizinho chorar ~chorou; H rir ~poeira; !medio Vizinho
Na segunda-feira, ele bateu na porta com outro desenho. | @sala; +porta; #toctoc ~bateu; Vizinho mostrarobj carta ~desenho; H pular ~desenho; !aberto`,
medo:c=>`{Ec}. | {lc}; {kp}; H frio ~medo; :H medo; !medio H aproxima
Não contava para ninguém. Inventava desculpa. | @escola; H negar ~contava; H ombros ~desculpa; !medio H
Festa? Estava com dor de barriga. Passeio? Tinha prova. | @escola; Bia chamar H ~festa; H negar ~barriga; !aberto
Até a noite em que o irmão menor sumiu. | @cidade noite; Mãe procurar ~sumiu; H assustar ~sumiu; !aberto
Procuraram na rua inteira. | @cidade noite; M procurar ~procuraram; !distante
{H} sabia onde ele estava. | :H chocado; H pensar ~sabia; !close H aproxima
No único lugar onde {H} nunca entrava. | {lc} noite; {kp}; H parado; !distante
Por causa {dk}. | {lc} noite; {kp}; :H apavorado; !close H
Dava para chamar alguém. Ia demorar. | H procurar ~chamar; !medio H
{H} foi. Contando os passos. | {lc} noite; H furtivo ~foi; #passos ~passos; !aberto
No décimo, quis voltar. | H frio ~voltar; #coracao ~voltar; !close H
No vigésimo, ouviu um choro baixinho. | H assustar ~choro; !medio H aproxima
O irmão estava encolhido no canto. | Irmão sentar ~encolhido; :Irmão apavorado; H andar; !aberto
Eu também estou com medo, falou {H}. | H ajoelhar ~também; :H emocionado; !close H
Segura a minha mão. | H apontar Irmão ~segura; Irmão levantar ~mão; !aberto
Saíram juntos, bem devagar. | {lc} noite; H andar; Irmão andar; !distante
O medo não foi embora. | @cidade manhã; H sentar; Irmão sentar; !medio H
Mas agora {H} conta para alguém quando ele vem. | H chamar Bia ~conta; Bia abracar H ~alguém; :H aliviado; !aberto`,
ensinar:c=>`{Ec}. | {lc}; H apontar ~ensina; ${c.LA} parado; !aberto
Na primeira vez, saiu tudo errado. | {lc}; ${c.LA} facepalm ~errado; #erro ~errado; !medio ${c.LA}
{Lc} quis desistir. | ${c.LA} bracoscruzados ~desistir; :${c.LA} triste; !close ${c.LA}
{H} não deu bronca. Fez de novo, mais devagar. | H negar ~bronca; H empurrar ~devagar; !medio H
Olha a minha mão, falou. Agora, a sua. | H apontar ${c.LA} ~mão; ${c.LA} concordar ~sua; !close H aproxima
Toda semana, na mesma hora, no mesmo lugar. | {lc}; H rir; ${c.LA} rir; !distante
Um dia, ficou bom. | ${c.LA} pular ~bom; *estrelas ~bom; H aplaudir ~bom; !aberto
No outro, ficou melhor que o de {H}. | {lc}; ${c.LA} comemorar ~melhor; H assustar ~melhor; !aberto
{H} riu. Depois, ficou em silêncio. | H rir ~riu; H parado; :H emocionado; !close H aproxima
O tempo passou. As mãos de {H} começaram a tremer. | {lc} tarde; H frio ~tremer; :H cansado; !medio H
{Lc} fingia que não via. | ${c.LA} parado; :${c.LA} triste; !close ${c.LA}
Até que, um dia, {H} parou no meio. | {lc}; H parado; :H confuso; !medio H aproxima
Não lembrava o que vinha depois. | H pensar ~lembrava; :H triste; !close H
{Lc} chegou perto e segurou as mãos {dele}. | ${c.LA} andar ~perto; H assustar ~segurou; !aberto
Olha a minha mão, falou. Agora, a sua. | ${c.LA} apontar H ~mão; H chorar ~sua; !close ${c.LA}
Fizeram tudo de novo, mais devagar. | {lc}; H empurrar ~fizeram; ${c.LA} empurrar ~fizeram; !aberto
Não saiu igual. Saiu melhor. | {lc} tarde; H rir ~melhor; ${c.LA} abracar H ~melhor; *coracoes ~melhor; !distante aproxima`,
preso:c=>`{Ec}. | {lc}; H assustar; :H chocado; !distante aproxima
{H} gritou até ficar sem voz. Ninguém respondeu. | {lc}; H chamar ~gritou; H ofegante ~respondeu; !medio H
No primeiro dia, esperou ajuda. | {lc}; H sentar ~esperou; !distante
No segundo, parou de esperar. | H levantar ~parou; :H determinado; !medio H debaixo
Contou o que tinha e o que faltava. | H procurar ~tinha; H ombros ~faltava; !aberto
Faltava quase tudo. | H parado; :H medo; !close H aproxima
Tentou sair pelo caminho mais curto. Quase não voltou. | {lc}; H correr ~sair; H cair ~voltou; *tremor ~voltou; !aberto mao
Naquela noite, pensou em quem estava em casa. | {lc} noite; H sentar; H chorar ~casa; !medio H
E lembrou: quem se perde faz sinal. | *ideia H ~sinal; H levantar ~sinal; !close H aproxima
Juntou tudo o que brilhava. | {lc} noite; H pegar ~juntou; *estrelas ~brilhava; !aberto
Acendeu. Esperou. Nada. | {lc} noite; *luzdivina ~acendeu; H sentar ~esperou; !distante
Fez de novo na noite seguinte. E na outra. | {lc} noite; *luzdivina ~novo; H levantar ~outra; :H cansado; !distante
Na sétima noite, uma luz piscou de volta. | {lc} noite; *flash ~piscou; H assustar ~piscou; :H emocionado; !medio H aproxima
Bem longe dali, uma menina tinha visto da janela. | @quarto noite; +janela; Bia apontar ~visto; :Bia chocado; !medio Bia
Contou para todo mundo. Só a mãe acreditou. | @sala noite; Bia chamar Mãe ~contou; Mãe concordar ~acreditou; !aberto
Bastou. | @cidade noite; Mãe telefonar; #telefone ~bastou; !medio Mãe
Quando a ajuda chegou, {H} não conseguiu falar. | {lc} manhã; Socorrista correr ~chegou; H chorar ~falar; !aberto
Já em casa, {H} procurou aquela janela. | @cidade noite; H procurar ~procurou; !distante
E piscou a luz três vezes. | @cidade noite; *flash ~três; H acenar ~três; :H feliz; !medio H aproxima`,
salvar:c=>`Era um dia igual aos outros. | {lc}; {kp}; H acenar; M andar; !aberto
Até o primeiro estalo. | {lc}; #grave ~estalo; *tremor ~estalo; H assustar ~estalo; M assustar ~estalo; !aberto mao
{Ec}. Mas não foi como contam. | {lc}; {kp}; H parado; :H medo; !medio H aproxima
No primeiro segundo, {H} congelou. | :H apavorado; H frio ~congelou; #coracao ~congelou; !close H
No segundo, pensou em fugir. Dava tempo. | H andar ~fugir; !medio H
Aí ouviu alguém chorando. | H assustar ~chorando; :H chocado; !close H aproxima
{H} voltou. | {lc}; {kp}; H correr ~voltou; :H determinado; *riscos; !aberto direita
Tudo tremia. A saída estava fechada. | *tremor ~tremia; *fumaca ~saída; M assustar ~fechada; !aberto mao
${c.um?'{H} encontrou {k} no canto mais escuro. | {lc}; {kp}; H assustar ~encontrou; !medio H aproxima\nOlha para mim, falou. Já vamos sair.':'Olha para mim, falou. Um de cada vez.'} | H chamar ~olha; :H determinado; !close H
As mãos doíam. Não soltou. | H empurrar ~soltou; :H esforço; !medio H
${c.um?'{H} foi abrindo caminho com o próprio corpo. | {kp}; H empurrar ~caminho; :H esforço; !aberto':'Um por um, todos saíram. | M correr ~saíram; H acenar ~saíram; !aberto'}
${c.um?'Saíram. Um segundo depois, veio tudo abaixo. | {lc}; {kp};':'Quando passou a última pessoa, veio tudo abaixo. | {lc};'} *explosao ~abaixo; *poeira ~abaixo; H deslizar ~abaixo; !aberto mao
No jornal, escreveram que {H} não teve medo. | @cidade manhã; M ler ~jornal; !aberto
{H} leu e riu. | @sala; H ler ~leu; H rir ~riu; !medio H
Teve medo o tempo inteiro. | H negar ~medo; !close H aproxima
Naquela semana, deixaram um bilhete na porta. | @cidade; +porta; H pegar ~bilhete; !aberto
Eu vi você tremendo, dizia. E vi você ficar. | H ler ~dizia; H chorar ~ficar; :H emocionado; !close H aproxima`,
ciume:c=>`{Ec}. | {lc}; H bracoscruzados; :H triste; !medio H aproxima
Antes, a casa inteira era {dele}. | @sala; H pular ~casa; H dancar ~inteira; !aberto
Agora era tudo do bebê. | @quarto; Mãe rir ~bebê; H parado; !aberto
Fala baixo, ele está dormindo. | Mãe silencio ~baixo; H vergonha ~dormindo; !medio Mãe
{H} parou de falar alto. Depois, parou de falar. | @sala; H sentar ~parou; :H triste; !distante aproxima
Ninguém percebeu. Foi o que mais doeu. | :H triste; !close H aproxima
Uma noite, o bebê chorou e não parava mais. | @quarto noite; +berco; Mãe surtar ~parava; !aberto
A mãe tentou. O pai tentou. | @quarto noite; Mãe dancar ~mãe; Pai rezar ~pai; !aberto
{H} levantou, brav{o}. Chega! | H levantar ~levantou; H bravo ~chega; !medio H
O bebê parou. | @quarto noite; +berco; Mãe assustar ~parou; Pai assustar ~parou; !aberto
Olhou para {H}. E riu. | +berco; H assustar ~riu; !close H aproxima
{H} chegou perto, desconfiad{o}. | +berco; H furtivo ~perto; !medio H
Falou de novo, baixinho. Ele riu de novo. | +berco; H sussurrar ~baixinho; H rir ~riu; !close H
Ele só ri para você, a mãe falou. | Mãe apontar H ~você; :Mãe feliz; !medio Mãe
{H} fingiu que não ligou. | H ombros ~ligou; H rir; !close H
Na noite seguinte, foi sem ninguém chamar. | @quarto noite; +berco; H andar ~foi; !aberto
Ficou do lado do berço e contou como era antes. | +berco; H parado; H chamar ~contou; !medio H
Antes era bom, falou. Mas era meio quieto. | +berco; H rir ~quieto; *coracoes ~quieto; :H feliz; !medio H`,
devolver:c=>`{Ec}. Mas isso foi no fim. | {lc}; H parado; :H envergonhado; !distante aproxima
No começo, {H} pegou {k} e ninguém descobriu. | {lc} noite; {kp}; H furtivo ~pegou; !aberto
Esse era o problema. | H parado; :H medo; !close H aproxima
Na primeira noite, fez planos. | @quarto noite; H pensar ~planos; :H convencido; !medio H
Na segunda, não dormiu. | @quarto noite; H espreguicar ~dormiu; :H cansado; !medio H
Na terceira, viu no jornal de quem era. | @sala; H ler ~jornal; H assustar ~quem; !close H aproxima
Uma senhora. Era tudo o que ela tinha. | @cozinha; Senhora sentar; :Senhora triste; !distante aproxima
Dava para deixar na porta e correr. | @cidade noite; +porta; H furtivo ~deixar; !aberto
{H} deixou. E correu. | @cidade noite; +porta; {kp}; H correr ~correu; *riscos; !aberto direita
Parou na esquina. | @cidade noite; H ofegante ~parou; !medio H
Voltou e tocou a campainha. | +porta; H andar ~voltou; #toctoc ~tocou; :H determinado; !aberto
Fui eu, falou. | Senhora parado; H vergonha ~fui; :H envergonhado; !close H
Ela olhou por muito tempo. | Senhora bracoscruzados ~olhou; :Senhora desconfiado; !close Senhora aproxima
{H} esperou a polícia. | H parado; :H medo; !medio H
Já comeu hoje?, ela perguntou. | Senhora chamar H ~comeu; :Senhora neutro; !medio Senhora
{H} não soube responder. | H chorar ~responder; !close H aproxima
Ela colocou mais um prato na mesa. | @cozinha; +mesa; Senhora andar ~colocou; H sentar ~mesa; !aberto
{H} volta toda quinta. Conserta o telhado, leva as compras. | @cozinha; H andar ~compras; Senhora rir ~volta; !aberto
Ela nunca contou para ninguém. | Senhora sentar; H sentar; :Senhora feliz; !distante`,
tentar:c=>`{Ec}. | {lc}; H parado; :H triste; !medio H aproxima
Todo mundo tinha um conselho. | {lc}; M apontar H ~conselho; H parado; !aberto
Relaxa. Treina mais. É fácil. | M chamar ~relaxa; M ombros ~fácil; !aberto orbita
Não era. | H negar ~era; !close H
{H} tentava escondid{o}, para ninguém ver o erro. | {lc} noite; H furtivo ~escondid; H facepalm ~erro; !distante
Um dia, uma menina viu. | {lc}; Bia entrar ~menina; H assustar ~viu; !aberto
Ela não riu. Perguntou se podia tentar junto. | Bia chamar H ~tentar; :Bia feliz; !medio Bia
Ela também não conseguia. | Bia ombros ~conseguia; Bia rir; !close Bia
Erraram juntos a tarde inteira. | {lc} tarde; H cair ~erraram; Bia cair ~juntos; !aberto
Foi a primeira vez que errar teve graça. | H rir ~graça; Bia rir ~graça; !aberto
Virou encontro marcado. | {lc}; H acenar; Bia acenar ~encontro; !distante
Aí chegou o dia importante, com todo mundo olhando. | {lc}; M parado; H frio ~olhando; !aberto
{H} procurou a menina no meio das pessoas. | {lc}; M parado; H procurar ~procurou; :H medo; !medio H
Ela levantou a mão: pode errar. | Bia acenar ~levantou; :Bia feliz; !close Bia aproxima
{H} respirou. Parou de pensar nos outros. | :H determinado; !close H aproxima
E foi. | {lc}; H correr ~foi; *riscos; !medio H direita
Dessa vez, deu certo. | {lc}; H comemorar ~certo; M comemorar ~certo; *confete ~certo; #plateia ~certo; !aberto orbita
{H} nem ouviu os gritos. Foi direto até a menina. | H correr ~direto; Bia pular ~menina; !aberto
Agora é a sua vez, falou. | H apontar Bia ~sua; Bia assustar ~vez; :H feliz; !medio H`,
parou:c=>`{Ec}. | {lc}; H sentar; :H dor; !medio H aproxima
O médico falou muita coisa. {H} só ouviu: talvez. | @hospital; Doutor chamar ~falou; H sentar; :H chocado; !aberto
Na primeira semana, vieram visitas. | @quarto; M entrar ~visitas; H acenar ~visitas; !aberto
Na terceira, veio o silêncio. | @quarto; H sentar; :H triste; #grilosilencio; !distante
Da janela, dava para ver os outros continuando. | @quarto; +janela; H sentar ~janela; :H triste; !close H aproxima
Um dia, um menino parou lá embaixo. | @cidade; Menino entrar ~menino; !aberto
Ele imitava {H}. Fazia tudo errado. | @cidade; Menino dancar ~imitava; Menino cair ~errado; !medio Menino
{H} aguentou dois minutos. | @quarto; +janela; H bracoscruzados ~aguentou; !close H
Não é assim! O braço, mais alto! | @quarto; +janela; H chamar ~assim; H apontar ~alto; !medio H
No outro dia, ele voltou. Com mais três. | @cidade; Menino acenar ~voltou; M entrar ~três; !aberto
{H} ensinava de cima. Eles aprendiam embaixo. | @cidade; Menino dancar ~aprendiam; M dancar ~aprendiam; !distante
As semanas passaram mais rápido. | @quarto; +janela; H rir ~rápido; :H feliz; !medio H
Quando o médico deixou, {H} desceu. | @cidade manhã; H andar ~desceu; :H medo; !aberto
O primeiro passo saiu torto. | @cidade; H cambalear ~torto; M assustar ~torto; !medio H mao
Ninguém riu. | @cidade; Menino parado; M parado; !aberto
O braço, mais alto, falou o menino. | Menino apontar ~alto; :Menino feliz; !close Menino
{H} levantou o braço. | @cidade; H comemorar ~levantou; *luzdivina H ~levantou; :H emocionado; !medio H debaixo`,
amizade:c=>`{Ec}. | {lc}; {kp}; H parado; !distante aproxima
Ninguém gostou da ideia. Nem de um lado, nem do outro. | {lc}; {kp}; H parado; :H triste; !aberto
Começou com uma distância. Dez passos. | {lc}; {kp}; H sentar ~distância; !distante
{H} sentava de um lado. Do outro, só olhavam. | {lc}; {kp}; H sentar; !medio H
Na semana seguinte, nove passos. Depois, oito. | {lc} tarde; {kp}; H andar ~nove; H sentar ~oito; !aberto
No inverno, {k} e {H} já dormiam no mesmo lugar. | {lc} noite; {kp}; H dormir ~dormiam; !distante
Aí vieram os antigos companheiros de {H}. | {lc} noite; Capanga entrar ~vieram; H levantar ~companheiros; #grave ~companheiros; !aberto
Sai da frente, falaram. | Capanga apontar H ~sai; :Capanga furioso; !medio Capanga
{H} olhou para trás. | {lc} noite; {kp}; H assustar ~olhou; !aberto
{Kc} {estava} com medo. De novo. | {lc} noite; {kp}; !aberto aproxima
Dava para voltar a ser como antes. Era só um passo. | H parado; :H triste; !close H
{H} deu o passo. E ficou na frente deles. | {lc} noite; {kp}; H andar ~passo; H cintura ~frente; :H determinado; !aberto debaixo
Vão ter que passar por mim. | H bracoscruzados ~mim; :H determinado; !close H
Demorou. Mas foram embora. | {lc} noite; Capanga sair ~embora; H parado; !aberto
{H} já não tinha casa para voltar. | {lc} noite; H sentar; :H triste; !distante
Virou para trás, sem saber onde ia dormir. | H procurar ~virou; !medio H
E {k} {abriu} um espaço bem no meio. | {lc} noite; {kp}; H assustar ~espaço; H sentar ~meio; *coracoes ~meio; :H emocionado; !distante aproxima`,
falta:c=>`{Ec}. | @cidade; M assustar; !distante
No primeiro dia, as pessoas reclamaram. No segundo, brigaram na fila. | @cidade; M bravo ~reclamaram; M empurrar ~brigaram; !aberto
No terceiro, cada um trancou o que tinha. | @cidade; +porta; #porta ~trancou; H parado; !aberto
{H} só queria saber por quê. | H pensar ~saber; !close H aproxima
Foi atrás da causa, rua por rua. | @cidade; H procurar ~causa; H andar ~rua; !aberto direita
Saiu da cidade. Subiu o morro. | @campo; H andar ~subiu; !distante sobe
Lá em cima, achou o problema. ${c.pdU}. | @campo; +${c.pdP}; H assustar ~problema; !aberto
{H} empurrou. Ela nem mexeu. | +${c.pdP}; H empurrar ~empurrou; :H esforço; !medio H
Voltou e pediu ajuda. | @cidade; H correr ~voltou; H chamar ~ajuda; M parado; !aberto
Foram os mais fortes. Um de cada vez. | @campo; +${c.pdP}; Guarda empurrar ~fortes; Homem bracoscruzados ~vez; !aberto
Cada um queria resolver sem os outros. | +${c.pdP}; Homem cintura; Guarda bracoscruzados; !medio Guarda
A ${c.pd} não mexeu. | +${c.pdP}; Homem ofegante; Guarda ofegante ~mexeu; !aberto
Todo mundo junto, falou {H}. Até quem acha que não ajuda. | H chamar ~junto; :H determinado; !close H debaixo
Foi a Dona Rosa, de bengala. Foram as crianças. | @campo; Dona Rosa andar ~foi; M andar ~crianças; !aberto
No três. | +${c.pdP}; M empurrar ~três; H empurrar ~três; :H esforço; !aberto
A ${c.pd} rolou. | @campo; *tremor ~rolou; *poeira ~rolou; M assustar ~rolou; #grave ~rolou; !aberto mao
E {k} voltou. | @cidade; ${c.pd==='pedra'?'*agua ~voltou':'*luzdivina ~voltou'}; M comemorar ~voltou; !distante
Ninguém soube dizer quem empurrou mais. | @cidade; H ombros ~quem; M rir ~mais; !aberto`,
achado:c=>`{Ec}. | {lc}; {kp}; H pegar; :H chocado; !distante aproxima
Levou para casa e não contou para ninguém. | @quarto; {kp}; H furtivo ~levou; !aberto
Era a melhor coisa que já tinha acontecido. | @quarto; {kp}; H pular ~melhor; :H feliz; !medio H
Naquela noite, {k} ficou do lado da cama. | @quarto noite; +cama; {kp}; H sentar; !distante
No segundo dia, {H} não quis sair. E se alguém pegasse? | @quarto; {kp}; H negar ~sair; :H medo; !medio H
No terceiro, trancou a porta. No quarto, a janela. | @quarto; +janela; #porta ~trancou; H procurar ~janela; !aberto
Os amigos chamaram. Depois, pararam de chamar. | @cidade; Bia chamar ~chamaram; Bia sair ~pararam; !aberto
Uma noite, {H} ouviu alguém lá fora. | @quarto noite; +janela; H assustar ~ouviu; !close H aproxima
Era um menino, com uma lanterna fraca. | {lc} noite; Menino procurar ~menino; *luzdivina ~lanterna; !distante
Você viu {k}?, ele perguntou. | {lc} noite; Menino chamar H ~viu; :Menino triste; !medio Menino
{H} disse que não. | {lc} noite; H negar ~não; :H envergonhado; !close H aproxima
E fechou a porta. | @quarto noite; +porta; #porta ~fechou; H parado; !aberto
{Kc} já não parecia tão bonit{ko}. | @quarto noite; {kp}; H sentar; :H triste; !distante aproxima
Demorou uma hora para {H} abrir de novo. | @quarto noite; +porta; H andar ~abrir; #porta ~abrir; !aberto
O menino ainda estava lá. | {lc} noite; Menino sentar; H assustar ~ainda; !aberto
{H} entregou. Não soube o que dizer. | {lc} noite; {kp}; H vergonha ~entregou; Menino chorar ~dizer; !grupo
O menino pensou um pouco. Um dia seu, um dia meu, falou. | Menino pensar ~pensou; Menino apontar H ~seu; :Menino feliz; !medio Menino
Desde então, {k} troca de casa toda noite. | @cidade noite; {kp}; H andar; Menino acenar ~casa; !distante
E {H} nunca mais trancou a porta. | @quarto manhã; +porta; Bia entrar ~porta; H rir ~nunca; !aberto`,
novato:c=>`${c.ec?'{Ec}. | {lc}; H andar; M andar; !distante aproxima\n':''}Era o primeiro dia de {H}${c.ec?' no trabalho novo':''}. | {lc}; H entrar ~primeiro; !aberto
Ninguém deu bom dia. | {lc}; Homem parado; Atendente parado; H acenar ~bom; !aberto
{H} tentou ajudar. Derrubou tudo. | {lc}; H correr ~ajudar; H cair ~derrubou; *poeira ~derrubou; !aberto
Tentou arrumar. Ficou pior. | {lc}; H facepalm ~pior; Homem bravo ~pior; !medio H
Mais um erro e você vai embora, falou o chefe. | Homem apontar H ~erro; :Homem furioso; !medio Homem
{H} ficou bem quieto. Quase não respirava. | H parado; :H medo; !close H aproxima
Aí reparou em uma coisa. | H procurar ~reparou; !medio H
Todo dia, na mesma hora, uma moça chorava no corredor. | {lc}; Atendente chorar ~chorava; H assustar ~moça; !distante
Todo mundo passava. Ninguém parava. | {lc}; M andar ~passava; Atendente chorar; !aberto
{H} parou. | {lc}; H andar ~parou; Atendente assustar ~parou; !medio H
Não falou nada. Só sentou do lado. | {lc}; H sentar ~sentou; Atendente sentar; !distante aproxima
O chefe viu. Era hora de trabalho. | {lc}; Homem entrar ~chefe; Homem cintura ~hora; !aberto
Chamou {H} na frente de todo mundo. | {lc}; Homem chamar H ~chamou; M parado; :H medo; !aberto
Você errou tudo desde que chegou, falou. | Homem apontar H ~errou; !close Homem
E é o único que perguntou como a minha filha estava. | Homem chorar ~filha; :Homem emocionado; Atendente assustar ~filha; !grupo
No outro dia, {H} entrou. | {lc} manhã; H entrar ~entrou; !distante
E todo mundo deu bom dia. | {lc} manhã; M acenar ~bom; H comemorar ~dia; :H feliz; !aberto
{H} ficou tão feliz que derrubou tudo de novo. | {lc}; H pular ~feliz; H cair ~derrubou; *poeira ~derrubou; M rir ~novo; !aberto`,
costume:c=>`{Ec}. | {lc}; {kp}; H andar; !distante aproxima
Ninguém tinha pedido. {H} achou que precisava. | {lc}; {kp}; H ombros ~pedido; H concordar ~precisava; !medio H
No primeiro dia, deu tudo errado. | {lc}; H cair ~errado; #erro ~errado; !aberto
No segundo, um pouco menos. | {lc}; {kp}; H levantar ~pouco; :H determinado; !medio H
Quem passava achava graça. | {lc}; M rir ~graça; H parado; !aberto
Por que você faz isso?, perguntou uma menina. | {lc}; Bia chamar H ~faz; !medio Bia
{H} pensou. Era a primeira vez que perguntavam. | H pensar ~pensou; !close H aproxima
Porque uma vez alguém fez por mim. | H apontar ~mim; :H emocionado; !close H
A menina ficou olhando até o fim. | {lc}; Bia sentar; H andar; !distante
No outro dia, voltou para ajudar. | {lc} manhã; Bia pular ~ajudar; H assustar ~voltou; !aberto
Virou costume. Chuva ou sol. | {lc}; {kp}; H rir; Bia rir ~costume; !aberto direita
Até a manhã em que {H} não apareceu. | {lc} manhã; Bia procurar ~apareceu; !distante
A menina esperou. Depois, foi bater na porta. | @cidade; +porta; Bia andar ~foi; #toctoc ~bater; !aberto
{H} estava sem força nem para levantar. | @quarto; +cama; H sentar; :H cansado; !medio H
Hoje não vai dar, falou. | H negar ~dar; :H triste; !close H
A menina olhou para a rua. Tinha gente esperando. | @cidade; M parado; Bia parado; !distante
Então hoje é com a gente. | Bia chamar ~gente; :Bia determinado; !close Bia aproxima
E fizeram. Tudo errado, igual ao primeiro dia. | {lc}; Bia cair ~errado; M empurrar ~fizeram; !aberto
{H} viu tudo pela janela. | @quarto; +janela; H levantar ~viu; H chorar ~janela; :H emocionado; !medio H aproxima
Ninguém precisou pedir. | {lc}; {kp}; M acenar; Bia acenar; *luzdivina; !distante afasta`});
Object.assign(TIT3,{construir:'Quem segurou do outro lado',medo:'Vinte passos',ensinar:'Agora, a sua',preso:'Três luzes',salvar:'E vi você ficar',ciume:'Meio quieto',devolver:'Mais um prato',tentar:'Pode errar',parou:'Mais alto',amizade:'Dez passos',falta:'No três',costume:'Ninguém tinha pedido',achado:'Um dia seu, um dia meu',novato:'Primeiro dia'});
Object.assign(ELE3,{Socorrista:'homem com capacete vermelho e camisa laranja',Pai:'homem com bigode e camisa azul',Capanga:'lobo'});
// corta um pedaço nominal: "um foguete no quintal" → "um foguete"
const nomeN=s=>{const w=String(s||'').trim().split(/\s+/),o=[];for(const x of w){const a=sa(x).replace(/[^a-z-]/g,'');if(o.length>1&&/^(no|na|nos|nas|em|num|numa|para|pra|que|e|com|por|pelo|pela|quando|mas|ate|sem|ao|aos|as|dentro|perto|do|da|dos|das)$/.test(a)&&!(/^(do|da|de|dos|das)$/.test(a)&&o.length===2&&w.length>o.length+1))break;o.push(x.replace(/[.,!?;:]/g,''));if(/[.,!?;:]$/.test(x)||o.length>4)break}return o.join(' ').toLowerCase()};
const defN=n=>n.replace(/^um /,'o ').replace(/^uma /,'a ').replace(/^uns /,'os ').replace(/^umas /,'as ').replace(/^(seu|meu) /,'o ').replace(/^(sua|minha) /,'a ');
const limpaPed=txt=>String(txt||'').replace(/[“”"]/g,'').replace(/\s+/g,' ').trim().replace(/^(?:por favor,?\s*)?(?:(?:eu )?(?:quero|queria|gostaria de)\s+)?(?:(?:crie|cria|criar|gere|gera|gerar|fa[cç]a|faz|fazer|conte|conta|escreva|invente|monte|me d[aá])\s+)?(?:(?:um |uma |o |a )?(?:hist[oó]ria|v[ií]deo|anima[cç][aã]o|curta|filme|epis[oó]dio|conto|roteiro|desenho)[^,.:]{0,30}?\s*(?:sobre|em que|onde|que fala (?:de|sobre)|que conta|de|com|:)\s+)?/i,'').replace(/[,.]?\s*(?:com |e )?(?:um )?final (?:feliz|triste|com reviravolta|surpreendente).*$/i,'').replace(/[,.]?\s*(?:de|com) \d+ minutos?.*$/i,'').replace(/[.!]+$/,'').trim();
// tipo de acontecimento do pedido
function leFato(S){const e=limpaPed(S.txt),t=sa(e),m=(r)=>e.match(r),V=(o,k)=>({k:o,n:k});let q;
 if(q=m(/\b(?:constr[oó]\w*|constru\w*|mont(?:a|am|ou|aram)|invent(?:a|am|ou|aram)|fabric(?:a|am|ou))\s+((?:um|uma|o|a|seu|sua|uns|umas)\s+.+)$/i))return V('construir',q[1]);
 if(q=m(/\b(?:medo|pavor|p[aâ]nico) (d[eoa]s?) (.+)$/i))return V('medo',/^d[oa]s?$/i.test(q[1])?q[1].slice(1)+' '+q[2]:/(ar|er|ir)$/.test(q[2].split(' ')[0])?q[2]:(FEMX(q[2].split(' ')[0])?'a':'o')+(/s$/.test(q[2].split(' ')[0])?'s ':' ')+q[2]);
 if(/\b(fazer|ter|arrumar|encontrar) (um |uma |novos |mais )?amig/.test(t)||/\b(nao tem|sem) (nenhum )?amig/.test(t))return V('novato');
 if(/\b(ensin(a|ou|am|ava)|aprend(e|eu|em|er) (a|com))\b/.test(t))return V('ensinar');
 if(/\b(preso|presa|presos|presas|perdid[oa]s? (n[oa]|em)|naufrag\w*|isolad[oa])\b/.test(t))return V('preso');
 if(/\bciume/.test(t)||/\b(irmao|irma|bebe) (mais nov|recem|menor)/.test(t))return V('ciume');
 if(q=m(/\b(?:devolv\w+)\s+((?:o|a|os|as|um|uma|tudo)\b.*)$/i))return V('devolver',q[1]);if(/\barrepend/.test(t))return V('devolver','o dinheiro');
 if(/\b(quebr(ou|a)|machuc(ou|a)|torceu|operou|perdeu) (a|o|as|os) (perna|braco|pe|mao|joelho|visao|voz|audicao)/.test(t)||/\b(doente|cadeira de rodas|fica(ou)? ceg[oa]|aciden)/.test(t))return V('parou');
 if(q=m(/\b(?:vir(?:ou|a|am|aram)|torn(?:ou|a)-se|fica(?:m)?|ficou|[eé]) amig[oa]s? (d[eoa]s?|com) (.+)$/i))return V('amizade',/^d[oa]s/i.test(q[1])?q[1].slice(1)+' '+q[2]:/^d[oa]$/i.test(q[1])?q[1].slice(1)+' '+q[2]:q[2]);
 if(q=m(/\b(?:fica|ficou|est[aá]|estava|acorda|acordou)?\s*sem (?:nenhuma? )?(\S+)/i))if(/\b(cidade|vila|bairro|aldeia|reino|escola|mundo|rua|pais)\b/.test(t)&&/^(agua|luz|energia|internet|sinal|eletricidade)$/.test(sa(q[1]).replace(/\W/g,'')))return V('falta',(FEMX(q[1].toLowerCase())?'a ':'o ')+q[1]);
 if(/\b(salv(a|ou|am|ar|ando)|resgat|socorr|protege|defende)/.test(t))return V('salvar',(m(/\b(?:salv\w+|resgat\w+|socorr\w+|proteg\w+)\s+(.+)$/i)||[])[1]);
 if(/\b(nunca|nao (sab|conseg|pod|gost)|ainda nao)/.test(t))return V('tentar');
 if(q=m(/\b(?:vir(?:a|ou|ar)|se torn(?:a|ou)|quer(?:ia)? (?:ser|virar)|sonha(?:va)? (?:em )?ser)\s+(.+)$/i))return{k:'treino',q:'ser '+q[1].replace(/^(um|uma) /i,'')};
 if(q=m(/\b(?:quer(?:ia)?|sonha(?:va)? em)\s+([a-zà-ÿ]+(?:ar|er|ir)\b.*)$/i))return{k:'treino',q:q[1]};
 if(q=m(/\b(?:descobr|encontr|ach|pesc|captur|v)(?:e|a|ou|iu|eu|am|em|aram)\s+((?:um|uma)\s+.+)$/i))return V(/\b(cidade|porta|passagem|caverna|tunel|floresta|ilha|monstro|dragao|sereia|alien\w*|dinossauro|bicho|criatura|planeta|mundo|vila|segredo|fantasma|baleia)\b/.test(sa(nomeN(q[1])))?'segredo':'achado',q[1]);
 return null}
// substitui a escolha antiga: primeiro o fato pedido, depois o tipo de personagem, por fim o costume
TS.segredo=(f=>c=>f(c).replace('Ninguém acreditou.','Todo mundo riu.').replace('~acreditou','~riu').replace('M rir ~ninguém','M rir ~riu'))(TS.segredo);
TS.pegadas=(f=>c=>c.rua?f(c).replace('naquela casa','naquele lugar').replace('A porta fechou devagar','O portão fechou devagar').replace('O chão era só poeira','O chão era só terra').replace('subiram a escada','foram mais para o fundo').replace(/~subiram/g,'~foram').replace('~portas','~caminho').replace('As pegadas subiram junto','As pegadas foram junto').replace('No andar de cima, uma porta','Mais na frente, um portão').replace('abriu sozinha','abriu sozinho').replace('A sala tinha três portas. Antes, era uma.','O caminho se dividia em três. Antes, era um só.'):f(c))(TS.pegadas);
const RMEDO=/terror|medo|assombr|horror|sombri|fantasm|assustador|cemiterio/,vago=S=>{const e=limpaPed(S.txt);return!RDUVIDA.test(sa(S.txt))&&!/\bque\b/i.test(e)&&e.split(' ').length<10&&(S.her||S.nome||S.lugar)&&!leFato(S)&&(RCRIA.test(sa(S.txt))||!leTema(S.txt,S)&&S.g&&GPAL.some(x=>x[1].test(sa(S.txt))))};
const trama3a=trama3;trama3=function(S){if(S.cid||S.dom)return null;const t=sa(S.txt||''),f=S.fato=S.eu?null:leFato(S);const S1={...S,obj:null,objL:null,det:null,alvo:S.alvo==='duo'?null:S.alvo};if(S.vil?.mau){const a=trama3a(S1);if(a)return a}
 if(/\babandonad/.test(t)&&S.her){const a=trama3a(S1);if(a)return a}
 if(/\b(brig|discut|disput)/.test(t)&&!S.vil&&/(^|\s)[A-ZÀ-Ý][a-zà-ÿ]+ e [A-ZÀ-Ý]/.test(S.txt))return{k:'fita'};
 if(f){if(f.k==='treino')S.quer=S.quer||f.q;if(f.k!=='ensinar'||/\b(net|filh|alun|irma|crianca|amig|menin)/.test(t.replace(sa(S.her?.w||''),'')))return{k:f.k}}
 const a=trama3a(S1);if(a&&!(a.k==='aolado'&&!/^(fala|ouve|escuta|ve |enxerga|conversa|consegue|le |voa|sente|some|fica invis|solta|controla)/.test(sa(S.dote||'')))&&!(a.k==='pegadas'&&S.her&&!RMEDO.test(t))&&!(a.k==='segredo'&&!S.her)&&!(a.k==='desenho'&&!/esquec|trabalh|tempo|ausent|brig|longe|ocupad|celular/.test(t)))return a;
 const e=limpaPed(S.txt);if(S.her&&ROT4.test(sa(e))||/^(dois|duas|tr[eê]s|quatro)\s/i.test(e)&&ROT4.test(sa(e)))return{k:'costume'};
 if(vago(S)&&!S.vil&&S.alvo!=='duo'){if(RMEDO.test(t))return{k:'pegadas'};if(S.her&&S.lugar)return{k:'novato'};return{k:'atalho'}}return null};
// ofícios e gestos repetidos: só estes cabem na trama "costume"
const ROT4=/\b(entreg|cuid|cozinh|varr|limp|lev|consert|plant|cant|toc|pint|cont|distribu|aliment|da comida|vend|ajud|recolh|costur|faz (pao|bolo|comida|brinquedo)|le |leem|visit|rega|acend|desenh|danc|escrev)\w*/;
// frase do pedido pronta para o narrador
const fraseE=S=>{let e=limpaPed(S.txt).split(/[.!?;\n]/)[0].trim().replace(/^((?:um|uma|o|a|dois|duas|três|os|as|[A-ZÀ-Ý][a-zà-ÿ]+)\b[^,]{0,46}?)\s+que\s+(?=[a-zà-ÿ])/i,'$1 ');
 const w=S.her?.w;if(w){const m=e.match(new RegExp('^((?:um|uma|o|a)\\s+'+w.replace(/[^\wà-ÿ-]/gi,'')+')\\s+(.+)$','i'));if(m){if(/^com (medo|ci[uú]me|vontade|saudade)/i.test(m[2]))e=m[1]+' tinha '+m[2].slice(4);else if(/^(pres|perdid|isolad|sozinh|escondid|abandonad)[oa]\b|^(no|na|em|num|numa|dentro)\b/i.test(m[2])&&!/\s(\S+(ou|eu|iu)|vai|quer|tem|precisa|tenta|encontra|descobre)\s/i.test(m[2]))e=m[1]+' estava '+m[2]}}
 e=e.replace(/\s+(?:estão |estavam )?perdid[oa]s (?=n[oa]s? |em |num)/i,' se perderam ').replace(/\bmarte\b/g,'Marte');return e?e[0].toUpperCase()+e.slice(1):''};
const LUG4=S=>{const t=sa(S.txt||'');return{construir:'campo',medo:/escuro|noite|monstro/.test(t)?'quarto':/altura/.test(t)?'montanha':/agua|mar\b/.test(t)?'praia':'floresta',ensinar:/cozinh|pao|bolo|receita|comida/.test(t)?'cozinha':'praça',preso:'floresta',salvar:'cidade',ciume:'sala',devolver:'cidade',tentar:'escola',parou:/danc|bailar|cant|music|ator|atriz/.test(t)?'palco':'praça',amizade:'campo',costume:'cidade'}};
// a coisa principal: como falar dela e como mostrar
const coisaN=(c,kk,el,H,ok)=>{const w=kk.replace(/^(o|a|os|as)\s+/i,''),w1=w.split(' ')[0];c.um=ok&&/^[oa]\s/i.test(kk)&&!/s$/.test(w1)&&!/^(cidade|vila|mundo|planeta|escola|povo|familia|turma|onibus)$/.test(sa(w1));const f=/^as?\s/i.test(kk)||!/^os?\s/i.test(kk)&&FEMX(w1),pl=/s$/.test(w1)&&!/(onibus|lapis|oculos)$/.test(sa(w1)),ag=/^(agua)$/.test(sa(w1));c.pd=ag?'pedra':'árvore';c.pdP=ag?'pedra':'árvore';c.pdU=ag?'Uma pedra fechava a passagem da água':'Uma árvore caída em cima dos fios';
 let kp='';if(ok){const sg=pl?w1.replace(/ões$/,'ão').replace(/ns$/,'m').replace(/([rz])es$/,'$1').replace(/s$/,''):w1;let b=null;try{b=descreve(sg).bicho||papelDe(sa(sg))}catch{}if(b&&!/^(tudo|dinheiro|escuro|mar|lua|estrela|sol)$/.test(sa(sg))){const N=cap2(sg);if(N!==H){el[N]=pl?sg:w;kp=N+' parado'}}else kp=pecaX(sg)||(/estrela|ceu/.test(sa(sg))?'*estrelas':/fogo/.test(sa(sg))?'*fogo':/chuva/.test(sa(sg))?'*agua':'')}
 return{kp,estava:pl?'estavam':'estava',abriu:pl?'abriram':'abriu',Kc:cap2(kk),dk:/^(o|a|os|as)\s/i.test(kk)?'d'+kk[0].toLowerCase()+kk.slice(1):'de '+kk,ko:(f?'a':'o')+(pl?'s':'')}};
// "Dois amigos…": cada um ganha nome; "Uma menina…": diz como ela se chama
const apresenta=(tx,S,H,fem,el,E)=>{const t=S.txt||'',i=tx.indexOf('\n');if(i<0||tx.slice(0,i).split('|')[0].includes('{H}')||/^(fita|atalho)$/.test(S.tr3||'')||sa(tx.split('|')[0]).includes(sa(H))||sa(E).includes(sa(H)))return tx;const du=/^(dois|duas)\s/i.test(E);let l;if(du){const f=/^duas/i.test(E),N=(f?['Malu','Sofia']:['Caio','Beto']).find(n=>n!==H);el[N]=f?'menina com cabelo preto e camisa amarela':'menino com cabelo preto e camisa amarela';l=`Um${f?'a':''} se chamava {H}. ${f?'A outra':'O outro'}, ${N}. | H acenar; ${N} acenar; !grupo`;tx=tx.split('\n').map(z=>{const m=/!(aberto|distante)/.test(z)&&z.match(/[|;] *H ([a-zç]+)( ~[^;|]+)?(?=;)/);return m&&!z.includes(N+' ')?z.replace(m[0],m[0]+'; '+N+' '+m[1]+(m[2]||'')):z}).join('\n');return tx.slice(0,tx.indexOf('\n')+1)+l+tx.slice(tx.indexOf('\n'))}else if(S.her&&S.ali&&!sa(H).includes(sa(S.ali.w))&&!/^(ensinar|desenho|sala|ciume)$/.test(S.tr3||'')&&!(S.fato?.n&&sa(S.fato.n).includes(sa(S.ali.w)))){const A=cap2(S.ali.w.toLowerCase());el[A]=S.ali.f;l=`${S.ali.fem?'A':'O'} ${S.ali.w.toLowerCase()} não saía de perto {dele}. | ${A} andar ~perto; H acenar; !grupo`}else if(S.her&&/^(menin|garot|jovem|crianc|homem|mulher|rapaz|moc|velh|senhor)/.test(sa(S.her.w)))l=`O nome del${fem?'a':'e'} é {H}. | H acenar; !medio H`;else return tx;return tx.slice(0,i+1)+l+tx.slice(i)};
const cabeP=S=>S.cid||S.dom||REFS.length>0||S.alvo==='duo'||!RDUVIDA.test(sa(S.txt))&&(vago(S)||(!S.eu||S.vil)&&!!trama3({...S}));
const RDUVIDA=/^(expli[cq]|como (funciona|se|fazer)|o que [eé]|por ?que|qual|quem (foi|[eé])|me ensin)/i;
const naoSei=(txt,m)=>({t:(m||'Sem IA, eu só sei montar alguns tipos de história, e esse pedido não cabe em nenhum deles. Prefiro avisar a inventar outra coisa.')+'\n**Como fazer essa história:** ligue a IA grátis, ou copie o pedido para qualquer IA (ChatGPT, Gemini, Claude) e cole a resposta aqui.',ac:'ombros',s:[{r:'✨ Ligar IA grátis',f:'ligaia'},{r:'Copiar pedido para outra IA',f:'ianarr'},{r:'Criar mesmo assim',f:'forca'}]});
// ---- "Nesta cidade…": a regra é o assunto, sem recheio ----
demos=()=>Array.from({length:8},()=>[]);
const TCID={
placa:c=>`${c.ab} | @cidade; M andar; !distante
${c.mais}A regra é tão velha que ninguém lembra quem fez. | @praça; +placa; H ler ~regra; !aberto
Meu nome é {H}. Eu perguntei por quê. | H acenar ~nome; H chamar ~perguntei; !medio H
A minha mãe fechou a cortina e mudou de assunto. | @sala; +janela; Mãe negar ~mudou; H ombros ~assunto; !aberto
Todo mundo obedece. Até a polícia. | @cidade; M marchar ~obedece; !aberto
Só que, um dia, eu vi a Dona Rosa. | @praça tarde; Dona Rosa andar ~vi; H assustar ~vi; !aberto
A pessoa mais velha da cidade. Sozinha, quebrando a regra. | ${c.ato('Dona Rosa')}; H agachar; !medio Dona Rosa aproxima
Eu esperei acontecer uma coisa horrível. | :H apavorado; H frio ~horrível; !close H
Não aconteceu nada. | Dona Rosa parado; #grilosilencio; !distante
Ela me viu e colocou o dedo na boca. | Dona Rosa silencio ~dedo; H assustar ~viu; !medio Dona Rosa
No outro dia, eu perguntei. | @sala; Dona Rosa sentar; H chamar Dona Rosa ~perguntei; !aberto
Fui eu que fiz a regra, ela falou. | :Dona Rosa triste; !close Dona Rosa aproxima
Eu perdi uma pessoa por causa disso. Faz quarenta anos. | Dona Rosa chorar ~perdi; :H chocado; !medio Dona Rosa
Eu só não queria que mais ninguém passasse por isso. | Dona Rosa rezar ~ninguém; !close Dona Rosa
E, uma vez por ano, a senhora quebra a regra. | H apontar Dona Rosa ~quebra; !medio H
Para lembrar como era, ela falou. | Dona Rosa concordar ~lembrar; :Dona Rosa emocionado; !close Dona Rosa
Eu não contei para ninguém. | @quarto noite; H sentar; :H triste; !distante
Mas, na vez seguinte, eu fui junto. | @praça; H andar ~fui; Dona Rosa assustar ~junto; !aberto
Depois, a minha mãe. Depois, a rua inteira. | @praça; Mãe andar ~mãe; M entrar ~rua; !distante
A placa ainda está lá. | @praça; +placa; H parado; !medio H
Só que alguém escreveu embaixo: sozinho, não. | +placa; H rir ~sozinho; Dona Rosa rir ~não; *coracoes ~não; !aberto aproxima`,
portas:c=>`${c.ab} | @cidade; M andar; !distante
${c.mais}Quem é de fora estranha. Quem é daqui nem comenta. | @cidade; Viajante assustar ~estranha; M ombros ~comenta; !aberto
Meu nome é {H}. Eu comentei. | H acenar ~nome; H chamar ~comentei; !medio H
Na escola, mandaram mudar de assunto. | @escola; Professora negar ~mudar; H sentar; !aberto
Em casa, a minha avó parou de lavar a louça. | @cozinha; Vó parado; H assustar ~parou; !aberto
Nem sempre foi assim, ela falou. | :Vó triste; !close Vó aproxima
Antes, a gente reparava uns nos outros. | @cidade; M acenar ~reparava; !aberto
Depois, cada um fechou a sua porta. E começou. | @cidade noite; +porta; #porta ~fechou; !distante
Eu não sabia se era verdade. Mas quis testar. | H pensar ~verdade; H concordar ~testar; :H determinado; !medio H
Bati na porta do vizinho que ninguém conhece. | @cidade; +porta; H chamar ~bati; #toctoc ~bati; !aberto
Ele demorou para abrir. | +porta; #porta ~abrir; Vizinho entrar ~abrir; H parado; !aberto
Fazia anos que ninguém batia. | Vizinho chorar ~anos; :Vizinho emocionado; !close Vizinho
No outro dia, a gente bateu em outra porta. Os dois. | @cidade; +porta; H chamar ~bateu; Vizinho chamar ~dois; !aberto
Depois, éramos sete. Depois, a rua inteira. | @cidade; M andar ~sete; H andar; !distante
Naquela semana, alguma coisa mudou. | @cidade manhã; *luzdivina ~mudou; M assustar ~mudou; !aberto
Não acabou. Só ficou menor. | @praça; H ombros ~acabou; H rir ~menor; !medio H
A minha avó diz que ainda falta muita porta. | @cozinha; Vó apontar ~porta; Vó rir; !medio Vó
Amanhã, eu bato na sua. | @cidade; H apontar ~sua; :H feliz; !close H aproxima`};
Object.assign(ELE3,{Viajante:'homem com chapéu e mala'});
const tramaNovaA=tramaNova;tramaNova=function(S,R,c,el){
 if(S.t||S.iv||S.vil||S.falta||R.tipo==='tem')return tramaNovaA(S,R,c,el);const proib=/^(e |é )?(proibid|ninguem pode|nao (se )?pode|quem)\b/.test(sa(S.R||''))||R.tipo==='proibido';
 if(['proibido','quem'].includes(R.tipo)&&/^quem\b/.test(sa(S.R||''))){S.tr='juntos';const z=tramaNovaA(S,R,c,el);if(z){z.serio=1;return z}}
 const k=S.tr=proib?'placa':'portas',ab=`${cap2('nest'+(/^(vila|cidade|escola|rua|ilha|aldeia)$/.test(S.onde)?'a':'e'))} ${S.onde||'cidade'}, ${String(S.R).replace(/[.!]+$/,'')}.`,mais=(S.mais||[]).map(m=>`${cap2(String(m).replace(/[.!]+$/,''))}. | @cidade; H assustar; M assustar; !aberto\n`).join('');
 const g=proib&&R.v?X=>act(X,R):X=>`${X} andar`;for(const n of['Mãe','Professora','Vizinho','Viajante'])if(TCID[k].toString().includes(n))el[n]=ELE3[n];
 return{tx:TCID[k]({ab,mais,ato:g}),tit:cap2(String(S.R).replace(/[.!]+$/,'')).slice(0,60),extra:[],v:'a cidade',ov:'a',k}};
const planejaB=planeja;planeja=function(S){const p=planejaB(S);if(S.cid)p.serio=1;return p};
// "Dois amigos…": o primeiro ganha nome próprio, e a frase não trata o par como uma pessoa só
const lePedido4=lePedido;lePedido=function(txt){txt=txt.replace(/^\s*(?:eu\s+)?perdi (?:o )?(?:meu|minha)\s+/i,m=>'Um menino perdeu '+(/minha/i.test(m)?'a ':'o '));const S=lePedido4(txt);if(/^(dois|duas|tres|quatro)$/.test(sa(S.nome||'')))S.nome=null;if(S.her&&/^(duelo|luta|briga|corrida|viagem|guerra|batalha)$/.test(sa(S.her.w)))S.her=null;const t0=limpaPed(txt),pr=t0.match(/^(dois|duas) ((?:amig|irm|menin|crian|prim|vizinh|g[eê]me|garot)[a-zà-ÿ]*s)\b/i);if(pr&&!S.cid&&!S.her)S.her={f:pr[2],w:pr[2],fem:/duas/i.test(pr[1])};
 if(S.vil&&!S.her&&!S.cid&&!S.dom&&new RegExp('^(um|uma|o|a) '+sa(S.vil.w)+'\\b').test(sa(t0))&&!/\b(atac|persegu|destro|invad|roub|assust|aterroriz|ameac)/.test(sa(t0))){S.her=S.vil;S.vil=null}
 {const sm=t0.match(/^(o|a|os|as)\s+(\S+(?:\s+d[aeo]s?\s+\S+)?)\s+(?:sumi|desaparece)(?:u|ram)\b/i);if(sm&&!S.cid){S.x=[sm[1].toLowerCase(),sm[2].toLowerCase()];S.alvo='busca';delete S.xi}}
 if(S.her&&/^(amig|irm|menin|crianc|prim|vizinh|gemeo|gemea|garot)\w*s$/.test(sa(S.her.w))&&!S.nome&&!/\b(brig|discut|disput)/.test(sa(txt))){const f=/as$/.test(sa(S.her.w))&&!/crianc/.test(sa(S.her.w));S.her={f:f?'menina':'menino',w:f?'menina':'menino',fem:f}}return S};
// sem IA, um pedido que não cabe em nenhuma trama é avisado, em vez de virar outra história
let FORCA=false,NOCHAT=false;
const criaEnredo4=criaEnredo;criaEnredo=function(S){if(NOCHAT&&!FORCA&&!S.seed&&!cabeP(S))throw Object.assign(Error('nao cabe'),{naoCabe:1});return criaEnredo4(S)};
const respEnredo4=respEnredo;respEnredo=function(S,p,ini){const r=respEnredo4(S,p,ini);r.t=r.t.replace(' Parei aqui para não repetir ideias; use **Continuar em outra parte** para seguir.',' Parei aqui para não encher o vídeo com outro assunto. Para um vídeo mais longo sobre a mesma ideia, use a IA.');r.t+='\n'+(iaOk()?'Escrita pelo criador do app, **sem a IA**.':'Escrita pelo criador do app. Com a **IA grátis** ligada, cada pedido ganha uma história escrita do zero.');if(p.serio)r.s=r.s.filter(x=>!(x.e&&(x.e.fim||x.e.tr)));return r};
// nas tramas antigas, saem todas as linhas do objeto e da marca que ninguém pediu
const semBugi4=semBugiganga;semBugiganga=function(p,S){if(p.nova||!['duo','dote'].includes(S.trama))return semBugi4(p,S);const O=OBJ[S.obj_],D=DET[S.det_],rx=[];for(const o of[O,D])for(const v of Object.values(o||{}))if(typeof v==='string')for(const l of v.split('\n')){const f=l.split('|')[0].replace(/\[[^\]]*\]?/g,'§').replace(/\{[^}]*\}/g,'§').trim();if(f.replace(/§/g,'').length>8)rx.push(new RegExp('^\\W*'+sa(f).replace(/[.*+?^${}()|\\]/g,'\\$&').replace(/§/g,'.*')+'\\W*$'))}const f=p.tx.split('\n').filter(l=>l.startsWith('###')||!rx.some(r=>r.test(sa(l.split('|')[0]).trim())));return semBugi4({...p,tx:f.join('\n')},S)};
