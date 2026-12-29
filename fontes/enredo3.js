// ===== TRAMAS COM CAUSA E CONSEQUÊNCIA: nada de objeto ou marca obrigatórios =====
// {H} herói, {v}/{Vc} antagonista, {o}/{ela} gênero do herói. Linhas com ° só entram em vídeo de mais de 1 minuto.
const TS={
ponte:c=>`{H} correu três ruas sem olhar para trás. | @cidade; H correr; V correr; :H apavorado; *riscos; !aberto
Logo atrás, {v} derrubava tudo. | V investida ~derrubava; *tremor ~tudo; :V furioso; !aberto chicote
Ninguém abriu a porta. | H chamar ~abriu; +porta; #toctoc ~porta; !medio H
Naquela manhã, era só mais um dia de aula. | @escola manhã; H andar; M andar; !aberto
Até o chão tremer. | *tremor ~chão; H assustar ~tremer; M assustar ~tremer; !aberto mao
{Vc} passou por todo mundo e parou na frente de {H}. | V entrar ~passou; M correr ~mundo; :V furioso; #grave ~parou; !aberto
Por que eu?, {H} pensou. | :H medo; !close H aproxima
Não deu tempo de responder. | H correr ~tempo; V correr ~tempo; *poeira; !aberto
{H} virou na rua da ponte. Era o caminho de casa. | @cidade; H correr ~virou; !aberto direita
{Vc} deu a volta e fechou a passagem. | V entrar ~volta; H assustar ~fechou; #grave ~fechou; !aberto
Tentou pela praça. Fechada também. | @praça; H correr ~praça; V entrar ~fechada; !aberto
Tentou pelo muro. {Vc} já estava lá. | +muro; H saltarobstaculo ~muro; V cintura ~estava; H assustar ~lá; !aberto
°{H} tentou ficar quiet{o} atrás de uma árvore. | +árvore; H agachar ~quiet; H ofegante; !medio H
°{Vc} sentou e esperou. | V sentar ~sentou; :V neutro; !medio V
Foi aí que {H} percebeu uma coisa estranha. | H pensar ~percebeu; :H desconfiado; !close H aproxima
{Vc} não atacava. Só não deixava passar. | V bracoscruzados ~atacava; !medio V
E era sempre do mesmo lado: o da ponte. | H procurar ~lado; H apontar ~ponte; !medio H
{H} parou de correr. As pernas ainda tremiam. | H ofegante ~parou; :H medo; !medio H
O que tem lá?, perguntou. | H chamar V ~perguntou; !close H
{Vc} olhou para a ponte. E ela estalou. | @cidade; V apontar ~olhou; #grave ~estalou; H assustar ~estalou; !aberto
Primeiro caiu uma pedra. Depois, a ponte inteira. | *poeira ~pedra; *tremor ~inteira; M assustar ~inteira; #trovao ~inteira; !aberto mao
Tinha gente em cima. | M assustar; :H chocado; !close H aproxima
{Vc} entrou na água e segurou tudo nas costas. | @praia; V empurrar ~segurou; :V esforço; *agua V ~água; !medio V
Corre!, {H} gritou. Dessa vez, para ajudar. | H chamar ~gritou; H correr ~ajudar; :H determinado; !medio H
Um por um, todos passaram. | M correr ~passaram; H acenar ~passaram; !aberto
Quando a última pessoa saiu, {v} caiu de cansaço. | V cair ~caiu; *poeira V ~caiu; :V cansado; !aberto
Ninguém chegou perto. {H} chegou. | M parado; H andar ~chegou; H ajoelhar; !aberto
Você podia ter avisado, falou {H}. | H chamar V ~avisado; :H aliviado; !close H
Eu tentei, falou {v}. Você correu. | V ombros ~tentei; :V cansado; !close V
No dia seguinte, os dois foram pelo caminho mais longo. | @campo manhã; H andar; V andar; :H feliz; !distante`,
revide:c=>`{Vc} tomou a cidade em uma noite. | @cidade noite; V rugir ~tomou; :V maligno; M correr ~cidade; *explosao ~noite; !aberto
Quem tentou enfrentar acabou no chão. | Guarda socar V ~enfrentar; V socar Guarda ~acabou; Guarda arremessado ~chão; !aberto
{H} foi mesmo assim. | H entrar ~foi; :H determinado; !medio H debaixo
Atacou com tudo o que tinha. | H combo V ~atacou; *centelhas ~tudo; !aberto orbita
{Vc} nem saiu do lugar. | V bracoscruzados ~saiu; :V convencido; !close V aproxima
Um golpe. Só um. | V golpear H ~golpe; H arremessado ~um; *choque H ~um; !aberto
{H} acordou longe, com a cidade pequena no horizonte. | @campo noite; H levantar ~acordou; :H dor; !distante
Dava para ir embora. Ninguém ia reclamar. | H andar ~embora; :H cansado; !medio H
Mas lá embaixo ainda tinha gente com medo. | @cidade noite; M frio ~medo; !aberto
{H} voltou. Só que não para lutar. Para olhar. | H furtivo ~voltou; :H desconfiado; !medio H
Ficou três noites escondid{o}, sem fazer barulho. | H agachar ~escondid; V marchar ~barulho; !aberto
E viu que era sempre igual. | V socar Guarda ~sempre; Guarda arremessado ~igual; H pensar; !aberto
{Vc} só batia em quem batia primeiro. | Guarda socar V ~batia; V golpear Guarda ~primeiro; !aberto
Quanto mais forte o golpe, mais forte a resposta. | H apontar ~forte; *ideia H ~resposta; :H chocado; !close H aproxima
Na quarta noite, {H} apareceu no meio da praça. | @praça noite; H andar ~apareceu; !distante
De novo você?, falou {v}. | V provocar H ~novo; :V convencido; !medio V
{H} não levantou a mão. | H parado; :H determinado; !close H debaixo
{Vc} atacou. {H} desviou. | V investida H ~atacou; H esquivar ~desviou; *riscos; !aberto
De novo. E de novo. | V golpear H ~novo; H matrix ~novo; !aberto orbita
Sem ninguém para devolver o golpe, {v} começou a cansar. | V ofegante ~cansar; :V cansado; !medio V
Luta!, gritou. A voz já falhava. | V rugir ~gritou; :V furioso; !close V mao
{H} deu um passo para o lado, na hora certa. | +muro; H esquivar ~passo; !medio H
E {v} foi com toda a força contra o próprio muro. | V investida ~força; V quebrar muro ~muro; *poeira ~muro; #trovao ~muro; !aberto
O muro caiu. {Vc}, também. | V cair ~também; *tremor ~caiu; !aberto
A cidade inteira saiu para a rua. | @cidade manhã; M comemorar ~rua; !distante
{H} estendeu a mão para {v}. | V sentar; H apontar V ~mão; :H aliviado; !aberto
Por quê?, perguntou {v}. | V ombros ~por; :V confuso; !close V
Porque alguém tem que parar primeiro. | H concordar ~parar; !close H aproxima`,
porta:c=>`Quando {H} acordou, {X} não estava. | @quarto manhã; H levantar ~acordou; H procurar ~estava; !medio H
A porta tinha ficado aberta a noite toda. | +porta; H assustar ~aberta; #porta ~porta; !aberto
E a última pessoa a passar por ela foi {H}. | H facepalm ~última; :H triste; !close H aproxima
{H} procurou na rua de trás. Nada. | @cidade; H procurar ~procurou; H ombros ~nada; !aberto
Na praça, na padaria, no ponto de ônibus. | @praça; H correr ~praça; M negar ~padaria; !aberto direita
Já deve ter ido longe, falou o vizinho. | Vizinho ombros ~longe; :H triste; !medio Vizinho
°{H} perguntou para gente que nunca tinha cumprimentado. | @comercio; H chamar ~perguntou; M negar ~nunca; !aberto
°Descobriu que morava em um bairro cheio de nomes. | M acenar ~nomes; H acenar; !aberto
Choveu a tarde inteira. {H} não voltou para casa. | @cidade chuva; H frio ~tarde; :H determinado; !medio H
Colou trinta cartazes. A chuva levou quase todos. | @cidade chuva; +placa; H chorar ~chuva; !aberto
O que sobrou, uma senhora leu. | Senhora ler ~leu; +placa; !medio Senhora
Eu vi, ela falou. Foi para o lado da casa abandonada. | Senhora apontar ~lado; H assustar ~vi; !medio Senhora
{H} correu sem nem agradecer. | H correr ~correu; *riscos; !aberto direita
Lá dentro, estava escuro e quieto. | @casa assombrada noite; H furtivo ~dentro; :H medo; !aberto
No fim do corredor, uma luz. | *luzdivina ~luz; H procurar ~corredor; !medio H aproxima
{Xc} estava lá. E não estava sozinh{xo}. | ${c.xa?c.XA+' sentar ~estava; ':''}Velho sentar ~sozinh; :Velho cansado; H assustar ~sozinh; !aberto
Tinha um velho sentado no chão, com febre. | Velho sentar; Velho frio ~febre; !close Velho
${c.xv?'{XEla} não saiu do meu lado, ele falou.':'Achei na rua. Foi a minha única companhia, ele falou.'} | ${c.xa?c.XA+' sentar; ':''}Velho concordar ~falou; :Velho emocionado; !close Velho
{H} queria pegar {X} e ir embora. | H pegar ~pegar; H andar ~embora; !medio H
Mas olhou para trás. | H parado; :H triste; !close H aproxima
Ninguém tinha procurado aquele homem. | Velho sentar; !distante aproxima
{H} pediu ajuda e esperou junto. | H telefonar ~ajuda; H sentar ~junto; Velho sentar; !aberto
Mais um dia e ele não aguentava, disse a médica. | @hospital; Médica concordar ~dia; H parado; !medio Médica
{H} voltou para casa com {X}. | @cidade manhã; H andar ~voltou; ${c.xa?c.XA+' andar; ':''}:H aliviado; !aberto
Naquela noite, conferiu a porta duas vezes. | @quarto noite; +porta; H empurrar ~conferiu; #porta ~duas; !medio H
E, no domingo, foi visitar o velho. {Xc} foi junto. | @hospital; Velho acenar ~visitar; H acenar; ${c.xa?c.XA+' pular ~junto; ':''}:Velho feliz; !aberto`,
semforca:c=>`{Xc} {sumiu} em uma manhã qualquer. | {lc} manhã; H rajada ~manhã; *fumaca H ~qualquer; !medio H
{H} tentou de novo. Nada. | H carregar ~novo; H ombros ~nada; #erro ~nada; !medio H
Falou para todo mundo que estava de férias. | @cidade; H acenar ~férias; M acenar ~mundo; :H envergonhado; !aberto
Ninguém mais pedia foto. Ninguém mais olhava. | M andar ~foto; H parado; :H triste; !distante
Pela primeira vez, {H} andou a pé pelo próprio bairro. | @comercio; H andar ~andou; !aberto direita
Ajudou a carregar uma compra. Segurou uma porta. | H carregar ~compra; Senhora acenar ~porta; +porta; !aberto
Coisas pequenas. Ninguém bateu palma. | H ombros ~pequenas; !medio H
°Um menino caiu da bicicleta. {H} ficou até ele parar de chorar. | @praça; Menino chorar ~caiu; H ajoelhar ~ficou; !aberto
°Você é aquela pessoa da televisão? Não, falou {H}. Hoje, não. | Menino apontar ~você; H negar ~hoje; !medio H
Na sexta, o prédio da esquina pegou fogo. | @cidade; *fogo prédio ~fogo; +prédio; M assustar ~fogo; #alarme ~fogo; !aberto mao
Todo mundo olhou para {H}. | M apontar H ~olhou; :H medo; !medio H aproxima
Eu não consigo mais, {H} falou. | H negar ~consigo; :H triste; !close H
Mas tinha uma criança na janela. | Criança chamar ~criança; :Criança apavorado; +janela; !medio Criança
{H} respirou fundo e entrou. | H correr ~entrou; :H determinado; *fumaca ~entrou; !aberto
Fumaça. Calor. A escada caindo aos pedaços. | *fumaca ~fumaça; *fogo ~calor; *tremor ~pedaços; H cambalear; :H esforço; !medio H mao
Dessa vez, tudo doía de verdade. | H ajoelhar ~doía; :H dor; !close H
Achou a criança embaixo da mesa. | Criança agachar ~embaixo; +mesa; H assustar ~achou; !aberto
Segura em mim. Eu também estou com medo. | H abracar Criança ~segura; :H medo; !close H aproxima
Saíram os dois, cobertos de fumaça. | @cidade; H andar ~saíram; Criança andar; *fumaca H; M assustar; !aberto
A rua ficou em silêncio. Depois, aplaudiu. | M aplaudir ~aplaudiu; #plateia ~aplaudiu; !distante
{Xc} {voltou} na semana seguinte. | {lc} manhã; H rajada ~{voltou}; *luzdivina H ~{voltou}; !medio H
{H} nem percebeu na hora. Estava carregando uma compra. | @comercio; H andar ~carregando; Senhora andar; :H feliz; !aberto`,
recolhido:c=>`{Xc} {sumiu} de um dia para o outro. | @cidade; M procurar ~{sumiu}; *trevas ~outro; !distante
As pessoas reclamaram por dois dias. Depois, se acostumaram. | M ombros ~acostumaram; M andar; !aberto
{H}, não. | H parado; :H determinado; !close H aproxima
Perguntou quem tinha visto {x} por último. | H chamar ~perguntou; M ombros ~último; !aberto
Ninguém sabia. Ninguém prestava atenção fazia tempo. | M negar ~sabia; H pensar ~tempo; !medio H
Só uma velha apontou para a montanha. | Senhora apontar ~montanha; !medio Senhora
{H} subiu o dia inteiro. | @campo; H andar ~subiu; !distante sobe
Escorregou. Levantou. Escorregou de novo. | H cair ~escorregou; H levantar ~levantou; !aberto
°Pensou em voltar mais de uma vez. | H sentar ~voltar; :H cansado; !medio H
°Mas lá de cima dava para ver a cidade. Sem graça, sem ninguém na rua. | H procurar ~cidade; !distante
Lá no alto, encontrou {v}. | @caverna; V parado; *magico V ~encontrou; H assustar ~encontrou; !aberto
Devolve, falou {H}. A voz saiu pequena. | H apontar V ~devolve; :H medo; !close H
Eu não roubei, falou {v}. Eu guardei. | V negar ~roubei; :V triste; !close V aproxima
Vocês nem olhavam mais. | V ombros ~olhavam; !medio V
{H} quis discutir. Não achou o que dizer. | H negar ~discutir; H parado; :H envergonhado; !close H
Então pediu um dia. Só um. | H rezar ~pediu; !medio H
Desceu correndo e bateu de porta em porta. | @cidade; H correr ~desceu; +porta; #toctoc ~bateu; !aberto direita
Quase ninguém quis ouvir. | M negar ~ninguém; :H triste; !medio H
{H} foi sozinh{o} para o meio da praça e esperou. | @praça noite; H andar ~praça; H sentar ~esperou; !distante
Veio uma criança. Depois, a avó dela. | Criança andar ~criança; Senhora andar ~avó; !aberto
Depois, a rua inteira. | M entrar ~inteira; :H chocado; !aberto
Todo mundo em silêncio, olhando para o mesmo lugar. | M parado; H levantar ~olhando; !distante aproxima
E {x} {voltou}. | *luzdivina ~{voltou}; *estrelas ~{voltou}; M assustar ~{voltou}; #misterio; !aberto
Dessa vez, alguém agradeceu. | Criança acenar ~agradeceu; V acenar ~agradeceu; :V emocionado; !medio V`,
treino:c=>`Desde sempre, {H} só queria uma coisa: {q}. | {lc}; H pensar ~queria; :H encantado; !medio H
Na primeira tentativa, riram. | H vergonha ~tentativa; M rir ~riram; !aberto
Na segunda, nem olharam. | H acenar ~segunda; M andar ~olharam; !aberto
Isso não é para você, falou {v}. | V negar ~isso; :H triste; !medio V
{H} foi para casa e chorou. | @quarto noite; H chorar ~chorou; !medio H
Depois, começou do zero. | H levantar ~começou; :H determinado; !close H debaixo
De dia, trabalhava. De noite, treinava. | {lc} noite; H escrever ~treinava; !aberto
Errava. Anotava o erro. Errava diferente. | H facepalm ~errava; H escrever ~anotava; H ombros ~diferente; !medio H
Passou um mês. Passou um ano. | {lc}; H espreguicar ~mês; H escrever ~ano; !distante
Os amigos pararam de perguntar. | @cidade; M andar ~pararam; :H triste; !aberto
Só a avó ainda aparecia para assistir. | {lc} noite; Vó sentar ~avó; H acenar; !aberto
Melhor que ontem, ela dizia. Todo dia. | Vó concordar ~melhor; :Vó feliz; !close Vó
°Teve um dia que não foi melhor que ontem. | H cair ~melhor; :H cansado; !medio H
°A avó pensou um pouco. Então amanhã, ela falou. | Vó pensar ~pensou; Vó concordar ~amanhã; !medio Vó
Até que, numa noite importante, faltou alguém. | {lc}; V surtar ~faltou; M assustar ~faltou; !aberto
{Vc} olhou em volta. Só tinha {H}. | V procurar ~olhou; H parado; !aberto
Você tem uma chance, falou {v}. | V apontar H ~chance; :V desconfiado; !close V aproxima
As mãos tremiam. O começo foi horrível. | H frio ~tremiam; #erro ~horrível; :H medo; !medio H
Alguém no fundo riu, igual da primeira vez. | M rir ~riu; H parado; !aberto
{H} fechou os olhos. E lembrou de cada erro. | :H sonolento; !close H aproxima
Já tinha errado aquilo tudo. Em casa, sem ninguém ver. | {lc} noite; H facepalm ~errado; !medio H
Então fez do jeito que sabia. | {lc}; H comemorar ~fez; *magico H ~sabia; :H determinado; !aberto orbita
A risada parou. | M parado; :M chocado; !aberto
Quando acabou, ninguém falou nada. | H ofegante; #grilosilencio; !close H
Depois, a sala inteira levantou. | M aplaudir ~levantou; #plateia ~levantou; !distante
Quem ensinou você?, perguntou {v}. | V chamar ~ensinou; :V encantado; !medio V
{H} apontou para a última fileira. | H apontar ~apontou; :H emocionado; !close H
A avó estava lá. Como todo dia. | Vó acenar ~avó; :Vó feliz; +cadeira; !medio Vó aproxima`,
aolado:c=>`{H} {Y}. | {lc}; H parado; !medio H aproxima
Na escola, todo mundo sabia. | @escola; M apontar H ~sabia; !aberto
Alguns riam. Outros tinham pena. | M rir ~riam; H andar; !aberto
{H} não sabia o que era pior. | :H triste; !close H aproxima
Um dia, chegou uma menina nova. | Bela entrar ~chegou; M parado; !aberto
De todas as cadeiras vazias, ela escolheu a do lado de {H}. | +cadeira; Bela sentar ~escolheu; H assustar ~lado; !aberto
É verdade o que falam de você? | Bela chamar H ~verdade; !close Bela
{H} pensou em mentir. É, falou. | H pensar ~mentir; H concordar ~falou; :H envergonhado; !close H
Então me conta direito. | Bela concordar ~conta; :Bela feliz; !medio Bela
Era a primeira vez que alguém queria ouvir. | H chamar ~ouvir; :H emocionado; !close H
Conversaram até a escola fechar. | @escola noite; H rir; Bela rir; !distante
Eu também tenho uma coisa, ela falou. | Bela vergonha ~coisa; !medio Bela
Eu não sei ler. | :Bela triste; !close Bela aproxima
{H} não riu. | H negar ~riu; !close H
Fizeram um trato. Todo dia, depois da aula. | @escola; H joia ~trato; Bela joia ~trato; !aberto
Uma letra. Depois, uma palavra. Depois, uma página. | +lousa; Bela ler ~palavra; H apontar ~letra; !medio Bela
°Teve dia de rir. Teve dia de desistir. | Bela facepalm ~desistir; H rir ~rir; !aberto
°Mas no outro dia as duas cadeiras estavam ocupadas de novo. | Bela sentar; H sentar; +cadeira; !aberto
Aí a professora chamou Bela para ler na frente. | Professora chamar ~chamou; Bela assustar ~frente; !aberto
Ela travou na segunda linha. | +lousa; Bela frio ~travou; :Bela apavorado; !close Bela mao
Alguém riu. | M rir ~riu; !aberto
{H} levantou. As pernas não queriam. | H levantar ~levantou; :H medo; !medio H
Foi até a frente e ficou do lado dela. | H andar ~frente; Bela assustar ~lado; !aberto
Se for para rir, ri dos dois. | H bracoscruzados ~rir; :H determinado; !close H debaixo
Ninguém riu. | M parado; #grilosilencio; !distante
Bela leu até o fim. | Bela ler ~leu; :Bela feliz; *luzdivina Bela ~fim; !medio Bela
Na saída, um aluno novo perguntou se era verdade. | @escola manhã; Aluno chamar ~perguntou; !aberto
É, falou {H}. {H} {Y}. E daí? | H cintura ~daí; Bela rir ~daí; :H feliz; !medio H aproxima`,
desenho:c=>`{Ec}. | {lc}; H andar; !medio H
{Lc} percebeu antes de todo mundo. | ${c.LA} parado; :${c.LA} triste; !medio ${c.LA}
Não reclamou. Só parou de perguntar. | ${c.LA} ombros ~reclamou; ${c.LA} andar ~parou; !aberto
{H} achou que estava tudo bem. | H joia ~bem; :H aliviado; !medio H
Não estava. | :${c.LA} triste; !close ${c.LA} aproxima
Na escola, pediram para desenhar a família. | @escola; +lousa; ${c.LA} escrever ~desenhar; M escrever; !aberto
{Lc} desenhou três pessoas. Uma delas, de costas. | ${c.LA} escrever ~desenhou; !close ${c.LA}
A professora olhou o papel por muito tempo. | Professora ler ~papel; :Professora triste; !medio Professora
E mandou para casa, sem escrever nada. | Professora guardar ~casa; !medio Professora
{H} encontrou em cima da mesa, tarde da noite. | @cozinha noite; +mesa; H entrar ~encontrou; H ler ~noite; !aberto
Quem é esse de costas?, falou baixinho. | H pensar ~costas; !close H
{Lc} estava na porta, sem sono. | +porta; ${c.LA} parado; H assustar ~porta; !aberto
É você. Indo embora. | ${c.LA} apontar ~você; !close ${c.LA}
É como eu mais te vejo. | :${c.LA} triste; !close ${c.LA} aproxima
{H} sentou no chão da cozinha. | H sentar ~sentou; :H chocado; !medio H
Quis explicar. Tinha muita explicação. | :H triste; !close H
Nenhuma servia. | H negar ~nenhuma; !close H aproxima
Então pediu desculpa. Sem explicação nenhuma. | H chorar ~desculpa; ${c.LA} andar ~explicação; !aberto
No outro dia, {H} chegou mais cedo. | {lc}; H entrar ~chegou; ${c.LA} assustar ~cedo; !aberto
E no outro. E no outro. | H acenar ~outro; ${c.LA} pular ~outro; !aberto
Não deu para consertar tudo de uma vez. | H sentar ~consertar; ${c.LA} sentar; !distante
Mas {L} voltou a perguntar as coisas. | ${c.LA} chamar ~perguntar; H rir ~coisas; !medio ${c.LA}
Meses depois, veio outro desenho. | @cozinha; ${c.LA} mostrarobj carta ~desenho; H assustar ~desenho; !aberto
As mesmas três pessoas. | H ler ~mesmas; !close H
Dessa vez, todo mundo de frente. | H abracar ${c.LA} ~frente; :H emocionado; *coracoes ~frente; !medio H aproxima`,
sala:c=>`{H} percebeu em uma segunda-feira. | {lc}; H pensar ~percebeu; ${c.LA} sentar; !aberto
{Lc} dizia que estava tudo bem. | ${c.LA} joia ~bem; :${c.LA} neutro; !medio ${c.LA}
E era sempre a última pessoa a ir embora. | {lc} tarde; ${c.LA} sentar ~última; !distante
Dava para perguntar na frente de todo mundo. {H} não perguntou. | M sair ~mundo; H negar ~perguntou; !medio H
Esperou a sala ficar vazia. | H parado; ${c.LA} parado; !distante aproxima
Está tudo bem em casa? | H chamar ${c.LA} ~casa; !close H
Está. | ${c.LA} concordar; !close ${c.LA}
Rápido demais. | H pensar; :H desconfiado; !close H aproxima
No outro dia, {H} pediu ajuda para arrumar a sala. | {lc}; H chamar ~ajuda; +caixa; ${c.LA} assustar ~ajuda; !aberto
Só para {L}. | ${c.LA} apontar; !medio ${c.LA}
E, em troca, dividiu o almoço. | +mesa; H comer ~almoço; ${c.LA} comer ~almoço; !aberto
Virou costume. Toda segunda. Depois, todo dia. | H rir; ${c.LA} rir ~dia; !distante
Um dia, {L} contou. Tudo. | ${c.LA} chorar ~contou; !close ${c.LA}
{H} não disse coitad{Lo}. | H negar ~disse; !close H
Disse: vamos resolver isso juntos. | H abracar ${c.LA} ~juntos; :H determinado; !medio H
Teve porta fechada. Teve fila. Teve não. | @cidade; +porta; H chamar ~porta; Atendente negar ~não; !aberto
Teve dia de voltar para casa sem nada. | @cidade chuva; H andar ~voltar; :H cansado; !distante
{H} foi de novo na segunda seguinte. | @cidade; H marchar ~novo; :H determinado; !medio H debaixo
E alguém finalmente disse sim. | Atendente concordar ~sim; H comemorar ~sim; !aberto
Os anos passaram. A sala mudou de cor. | {lc} manhã; H sentar ~sala; !distante
Um dia, bateram na porta. | +porta; #toctoc ~bateram; H assustar ~porta; !medio H
Era uma pessoa alta, de jaleco branco. | Doutor entrar ~pessoa; !medio Doutor
Precisa de ajuda para arrumar a sala? | Doutor chamar H ~ajuda; :Doutor feliz; !close Doutor
{H} reconheceu pela pergunta. | H chorar ~reconheceu; H abracar Doutor ~pergunta; *coracoes ~pergunta; !medio H aproxima`,
acolhida:c=>`{H} viu o carro ir embora. | @deserto; +carro; H parado; !distante
Achou que era brincadeira. Esperou. | H sentar ~esperou; :H feliz; !medio H
Esperou até escurecer. | @deserto noite; H sentar; :H triste; !distante
Depois, choveu. | @cidade chuva; H frio ~choveu; !medio H
A cada carro que passava, {H} levantava. | +carro; H levantar ~levantava; #motor ~carro; !aberto
No terceiro dia, parou de levantar. | @cidade; H sentar; :H cansado; !close H aproxima
Foi aí que uma menina parou. | Bia entrar ~menina; !aberto
Ela não chamou. Só sentou perto. | Bia sentar ~sentou; H assustar ~perto; !aberto
No outro dia, voltou. E no outro. | Bia acenar ~voltou; H parado; !aberto
{H} não chegava perto. Já tinha aprendido. | H negar ~perto; :H desconfiado; !medio H
°Um dia, ela dormiu ali mesmo, de cansaço. | Bia dormir ~dormiu; !aberto
°{H} ficou acordad{o}, tomando conta. De longe. | H sentar ~conta; !distante
Até que veio uma noite de temporal, e ela não apareceu. | @cidade chuva; *raio ~temporal; H procurar ~apareceu; !distante
{H} esperou. | H parado; :H medo; !close H
Depois fez uma coisa que não fazia mais. Correu atrás. | H correr ~correu; :H determinado; *riscos; !aberto direita
Ela estava caída perto do rio, com o pé preso. | @floresta chuva; Bia sentar ~caída; :Bia dor; +pedra; H assustar ~preso; !aberto
{H} fez barulho até a voz falhar. | H chamar ~barulho; H surtar ~voz; !medio H mao
Acendeu uma luz. Depois, outra. | *luzdivina ~luz; !distante
O pai dela veio correndo. | Homem correr ~pai; Bia chamar ~pai; !aberto
Quem achou você? | Homem abracar Bia ~achou; !medio Homem
Ela só apontou. | Bia apontar H ~apontou; :H medo; !medio Bia
Naquela noite, {H} dormiu do lado de dentro. | @quarto noite; H dormir ~dormiu; Bia sentar; !aberto
De manhã, um carro ligou o motor lá fora. | @cidade manhã; +carro; #motor ~motor; H levantar ~carro; !aberto
{H} conhecia aquele barulho. | :H apavorado; !close H aproxima
A porta abriu. | #porta ~abriu; H assustar ~abriu; !medio H
Vem, ela falou. Você também. | Bia chamar H ~vem; :Bia feliz; H pular ~também; *coracoes ~também; !aberto`,
fita:c=>`Começou por causa ${c.dZ}. | @quarto; ${c.A1} apontar; ${c.A2} bracoscruzados; !aberto
Era a vez de ${c.A1}. ${c.A2} dizia que não. | ${c.A1} chamar ~vez; ${c.A2} negar ~dizia; !aberto
Um puxou. ${c.Um} puxou mais forte. | ${c.A1} empurrar ~puxou; ${c.A2} empurrar ~forte; :${c.A1} furioso; !medio ${c.A1} mao
E quebrou. | *impacto ~quebrou; #vidro ~quebrou; ${c.A1} assustar ~quebrou; ${c.A2} assustar ~quebrou; !aberto
A culpa é sua, os dois falaram. Juntos. | ${c.A1} apontar ${c.A2} ~sua; ${c.A2} apontar ${c.A1} ~sua; !aberto
A mãe dividiu o quarto no meio, com uma fita no chão. | Mãe apontar ~meio; Mãe bracoscruzados ~fita; !aberto
O primeiro dia foi ótimo. | ${c.A1} deitar; ${c.A1} dormir ~ótimo; !medio ${c.A1}
No segundo, ${c.A1} riu de uma coisa. | ${c.A1} rir ~riu; !medio ${c.A1}
E não tinha para quem contar. | ${c.A1} ombros ~contar; :${c.A1} triste; !close ${c.A1} aproxima
°${c.A2} achou a figurinha que faltava. Ficou olhando para ela, sem graça. | ${c.A2} pular ~achou; ${c.A2} parado; :${c.A2} entediado; !medio ${c.A2}
No terceiro dia, faltou luz. | @quarto noite; *trevas ~luz; ${c.A1} assustar ~luz; !aberto
Trovejou. ${c.A2} sempre teve medo de trovão. | *raio ~trovejou; ${c.A2} frio ~medo; :${c.A2} apavorado; !medio ${c.A2}
Nunca contou para ninguém. Mas ${c.A1} sabia. | ${c.A1} pensar ~sabia; !close ${c.A1}
Está acordad${c.o2}? | ${c.A1} sussurrar ~acordad; !medio ${c.A1}
Estou. | ${c.A2} concordar; :${c.A2} medo; !close ${c.A2}
Quer vir para cá? | ${c.A1} chamar ~vir; !close ${c.A1}
${c.A2} olhou para a fita. | ${c.A2} parado; !close ${c.A2}
E passou por cima. | ${c.A2} andar ~passou; !aberto
Conversaram até a chuva parar. | ${c.A1} rir; ${c.A2} rir ~parar; !distante
De manhã, a mãe trouxe um conserto torto. | @quarto manhã; Mãe entrar ~mãe; !aberto
Vai primeiro, falou ${c.A1}. | ${c.A1} apontar ~primeiro; !medio ${c.A1}
Não. Vai você. | ${c.A2} negar ~não; !medio ${c.A2}
Você. | ${c.A1} apontar ${c.A2} ~você; :${c.A1} bravo; !close ${c.A1}
E começou tudo de novo. | ${c.A1} apontar; ${c.A2} apontar; Mãe facepalm ~novo; #tadum ~novo; !aberto`,
pegadas:c=>`Todo mundo avisou para não entrar naquela casa. | {lc} noite; M negar ~avisou; +porta; !distante
{H} e o irmão entraram. Eram só cinco minutos. | H andar ~entraram; Irmão andar ~entraram; :H medo; !aberto
A porta fechou devagar. Foi o vento, falou o irmão. | @sala noite; +porta; #porta ~fechou; Irmão ombros ~vento; !aberto
Não tinha vento. | :H desconfiado; !close H aproxima
O chão era só poeira. Dava para ver as pegadas. | H agachar ~pegadas; !medio H inclina
As de {H}. As do irmão. | H apontar; Irmão parado; !aberto
E um terceiro par. | H assustar ~terceiro; #misterio ~terceiro; :H chocado; !close H aproxima
Já estava aí, falou o irmão. É antigo. | Irmão negar ~antigo; :Irmão medo; !medio Irmão
Os dois subiram a escada. | H furtivo ~subiram; Irmão furtivo ~subiram; !distante
As pegadas subiram junto. | H assustar ~pegadas; #passos ~subiram; !aberto inclina
{H} parou. | H parado; :H apavorado; !close H
Elas pararam um passo depois. | #passos ~passo; H frio ~depois; !medio H aproxima
°O irmão quis falar alguma coisa. {H} fez sinal para ficar quieto. | Irmão chamar ~falar; H silencio ~quieto; !aberto
°No andar de cima, uma porta abriu sozinha. | +porta; #porta ~abriu; H assustar ~sozinha; !aberto
Corre. | H correr; :H apavorado; *riscos; !aberto chicote
A sala tinha três portas. Antes, era uma. | +porta; H procurar ~portas; H assustar ~antes; !aberto orbita
Alguém pegou na mão de {H} e puxou para a esquerda. | H correr ~puxou; !medio H
Era o irmão. Só podia ser. | H ofegante ~irmão; !close H
Mas a mão estava gelada. | :H chocado; #coracao ~gelada; !close H aproxima
Aqui!, gritou o irmão. | #misterio ~aqui; H assustar ~gritou; !medio H
Lá de fora. Do outro lado da rua. | @cidade noite; Irmão chamar ~fora; :Irmão apavorado; !distante
{H} não olhou para o lado. Só soltou a mão. | @sala noite; H parado; :H apavorado; !close H
E correu até o portão. | H correr ~correu; *trevas ~portão; #coracao; !aberto direita
Por que você demorou tanto?, perguntou o irmão. | @cidade noite; Irmão chamar ~demorou; H ofegante; !aberto
Eu saí faz uma hora. | :Irmão medo; H assustar ~hora; !close Irmão
Voltaram para casa sem falar nada. | @cidade noite; H andar; Irmão andar; !distante
Antes de dormir, {H} olhou o chão do corredor. | @quarto noite; H agachar ~chão; !medio H
As pegadas do irmão. As pegadas de {H}. | H apontar ~irmão; !close H
E um terceiro par, indo para o quarto. | H assustar ~terceiro; *trevas ~quarto; #misterio ~terceiro; :H apavorado; !close H aproxima`,
atalho:c=>`Era para ser um passeio fácil. | {lc}; H andar; ${c.A2} andar; :H feliz; !distante
{H} queria a trilha. ${c.A2} queria o atalho. | H apontar ~trilha; ${c.A2} apontar ~atalho; !aberto
Foram pelo atalho. | ${c.A2} andar; H andar; H facepalm ~atalho; !aberto direita
Duas horas depois, passaram por uma pedra. A mesma pedra. | +pedra; H parado; H assustar ~mesma; !aberto
A culpa é sua, falou {H}. | H apontar ${c.A2} ~culpa; :H bravo; !medio H
${c.A2} não respondeu. Foi pior. | ${c.A2} parado; :${c.A2} triste; !close ${c.A2} aproxima
Escureceu. | {lc} noite; H procurar; !distante
Cada um sentou de um lado. | +fogueira; H sentar ~sentou; ${c.A2} sentar ~lado; !aberto
Fez frio. ${c.A2} estava sem casaco. | ${c.A2} frio ~frio; !medio ${c.A2}
{H} fingiu que não viu. Por uns dez minutos. | H bracoscruzados ~fingiu; :H convencido; !close H
Depois foi lá e sentou junto. | H andar ~foi; H sentar ~junto; !aberto
Eu queria que fosse especial, falou ${c.A2}. | ${c.A2} chamar ~especial; !close ${c.A2}
É a última vez. | :${c.A2} triste; !close ${c.A2} aproxima
Última por quê? | H assustar ~última; !close H
Eu vou me mudar. Na sexta. | ${c.A2} chorar ~mudar; !medio ${c.A2}
{H} ficou olhando para o fogo. | +fogueira; H sentar; :H triste; !medio H aproxima
°Lembrou do primeiro dia de aula. Os dois erraram de sala. | @escola; H andar ~aula; ${c.A2} andar ~erraram; H rir ~sala; !aberto
°Ficaram a manhã inteira na turma errada, só para não sair dali. | @escola; H sentar; ${c.A2} sentar; :H feliz; !aberto
Quase não falaram mais naquela noite. Nem precisava. | {lc} noite; +fogueira; H sentar; ${c.A2} sentar; *estrelas; !distante
De manhã, acharam a trilha. Estava a vinte passos. | {lc} manhã; H apontar ~trilha; ${c.A2} rir ~passos; !aberto
Dava para chegar em casa antes do almoço. | ${c.A2} andar ~casa; !distante
{H} olhou para a trilha. Olhou para ${c.A2}. | H parado; :H emocionado; !close H aproxima
Acho que é pelo outro lado, falou. | H apontar ~outro; :H feliz; !medio H
${c.A2} sabia que não era. | :${c.A2} emocionado; !close ${c.A2}
E foi. | ${c.A2} andar; H andar; *coracoes; !distante afasta`};
TS.segredo=c=>`{Ec}. | {lc}; H andar; H assustar; *magico; :H encantado; !distante aproxima
Contou na mesma noite. Ninguém acreditou. | @cidade noite; H chamar ~contou; M rir ~ninguém; !aberto
Então {H} levou uma pessoa. Só uma. | {lc}; H andar ~levou; Vizinho andar ~pessoa; Vizinho assustar ~uma; !aberto
No outro dia, vieram três. | {lc}; Vizinho apontar ~três; M entrar ~três; !aberto
Em uma semana, tinha fila. | {lc}; M parado; !distante
Em um mês, tinha cerca, ingresso e lixo no chão. | {lc}; +cerca; Vendedor chamar ~ingresso; M andar; !distante
{H} ficou famos{o}. Todo mundo queria foto. | @cidade; H acenar ~famos; M fotografar ~foto; :H envergonhado; !aberto
Uma madrugada, voltou sem ninguém. | {lc} noite; H andar ~voltou; !distante
Já não era igual. | H procurar; :H triste; !medio H
Estava quieto de um jeito ruim. | H parado; #grilosilencio; !close H aproxima
{H} sentou no chão e pediu desculpa para {k}. | {lc} noite; H sentar ~sentou; !medio H
°Se sentiu ridícul{o}. Mas ficou até clarear. | {lc} manhã; H sentar; !distante
De manhã, contou para todo mundo que era mentira. | @praça manhã; H chamar ~contou; M assustar ~mentira; !aberto
Que tinha inventado tudo. | H ombros ~inventado; :H determinado; !close H debaixo
Riram {dele} por um ano inteiro. | @cidade; M rir ~riram; M apontar H ~ano; !aberto
A fila acabou. A cerca caiu. | {lc}; #grave ~caiu; *poeira ~caiu; !distante
Alguns amigos pararam de ligar. | @quarto noite; H sentar; :H triste; !medio H
{H} nunca mais falou no assunto. | @quarto noite; H negar ~nunca; !close H
Dez anos depois, bateram na porta. | @sala; +porta; #toctoc ~bateram; H levantar ~porta; !aberto
Era uma menina, com o sapato cheio de terra. | Bia parado; :Bia medo; !medio Bia
Eu achei uma coisa, ela falou. Ninguém acredita em mim. | Bia chamar ~achei; :Bia triste; !close Bia aproxima
{H} olhou para o sapato. Conhecia aquela terra. | H pensar ~olhou; :H emocionado; !close H aproxima
Eu acredito. | H concordar ~acredito; !close H
Quer que eu mostre? | Bia pular ~mostre; :Bia feliz; !medio Bia
Antes, me promete uma coisa. | H ajoelhar ~antes; :H aliviado; !medio H aproxima`;
const TIT3={segredo:'Era tudo mentira',ponte:'O caminho da ponte',revide:'Quem bate primeiro',porta:'A porta aberta',semforca:'Uma manhã qualquer',recolhido:'Ninguém olhava mais',treino:'Melhor que ontem',aolado:'A cadeira do lado',desenho:'De costas',sala:'Tudo bem em casa?',acolhida:'Você também',fita:'A fita no chão',pegadas:'O terceiro par',atalho:'O atalho'};
const FAM3={pai:'homem com bigode e camisa azul',mae:'mulher com cabelo castanho e vestido vermelho',avo:'vovô com barba',vovo:'vovô com barba',filho:'menino com cabelo castanho e camisa verde',filha:'menina com cabelo castanho e vestido amarelo',marido:'homem com barba e camisa verde',esposa:'mulher com cabelo preto e vestido azul',tio:'homem com bigode e camisa laranja',tia:'mulher com cabelo ruivo e vestido verde'};
const ELE3={Vendedor:'homem com chapéu e colete',Guarda:'cavaleiro',Vizinho:'homem com camisa verde',Velho:'vovô com barba','Médica':'médica',Senhora:'vovó com vestido azul',Menino:'menino com camisa laranja','Criança':'menina com vestido amarelo',Bela:'menina com cabelo preto e vestido verde',Professora:'professora com óculos',Aluno:'menino com camisa roxa',Atendente:'mulher com camisa branca',Doutor:'médico',Bia:'menina com cabelo castanho e capa amarela',Homem:'homem com barba e camisa vermelha','Mãe':'mulher com cabelo castanho e vestido azul','Irmão':'menino com cabelo preto e camisa vermelha','Vó':'vovó'};
const LACO=/\b(filh[oa]s?|net[oa]|mae|pai|avo|esposa|marido|irma|irmao|alun[oa]|vizinh[oa]|amig[oa]|crianca|bebe)\b/;
// escolhe a trama pelo sentido do pedido; devolve null quando o pedido cita objeto, marca ou regra (as tramas antigas cuidam bem disso)
function trama3(S){if(S.cid||S.eu||S.dom||S.obj||S.objL||S.det||S.alvo==='duo'||S.paz)return null;const t=sa(S.txt||''),hw=sa(S.her?.w||''),am=(S.ali?.w||(t.replace(hw,'').match(LACO)||[])[0]||'').toLowerCase(),tr=k=>({k});
 if(/^(irma|amig|menin|crianca|gemeo|vizinh|prim)\w*s$/.test(hw)&&/\b(brig|discut|disput)/.test(t))return tr('fita');
 if(S.vil&&S.vil.mau)return tr(/\b(fog|fug|persegu|corre|escap)/.test(t)?'ponte':/\b(lut|enfrent|derrot|venc|batalh|combat|duel|contra|salv|deten|det[eé]m|defend)/.test(t)?'revide':sorte(['ponte','revide']));
 if(S.x&&!S.xi&&S.alvo==='busca'){const x=sa(S.x[1]);if(/poder|forca|magia|velocidade|talento|dom\b/.test(x))return tr('semforca');if(/\b(sol|lua|cor|cores|estrela|estrelas|musica|som|vento|chuva|mar|luz|noite|dia|natal|alegria|risada|agua|ceu|primavera|verao|inverno)\b/.test(x))return tr('recolhido');return tr('porta')}
 if(/\b(abandonad|sem (casa|familia|dono|teto)|orfa)/.test(t))return tr('acolhida');
 if(S.alvo==='sonho'&&S.quer)return tr('treino');
 if(/^(pai|mae|avo|vovo)/.test(hw)&&/^(filh|net|crianca|bebe|menin)/.test(am))return tr('desenho');
 if(am&&S.her&&/\b(descobr|percebe|nota|ajud|desconfi|repara)/.test(t))return tr('sala');
 if(S.dote&&S.her&&!/^(gato|cachorro|robo|dragao)/.test(hw))return tr('aolado');
 if(S.g==='Terror'&&(S.lugar||!S.her))return tr('pegadas');
 if(S.her&&/\b(descobr|encontr|ach)(e|a|ou|iu)\s+(um|uma)\b/.test(t)&&!papelDe((t.match(/\b(?:descobr|encontr|ach)\w+\s+(?:um|uma)\s+([a-z]+)/)||[])[1]||''))return tr('segredo');
 const ns=(S.txt||'').match(/(?:^|[^a-zà-ÿ])(?:[AOao] )?([A-ZÀ-Ý][a-zà-ÿ]{2,}) e (?:[ao] )?([A-ZÀ-Ý][a-zà-ÿ]{2,})/)||(S.txt||'').match(/\b(dois|duas) (amig[oa]s|irm[aã]o?s|menin[oa]s|crian[cç]as|prim[oa]s)\b/i);if(ns&&/\b(acamp|viaj|passei|trilha|floresta|praia|explor|aventura|montanha|perd)/.test(t))return tr('atalho');
 return null}
const planeja0=planeja;planeja=function(S){const p=planeja0(S),e=trama3(S);if(!e||REFS.length)return e||S.cid||S.obj||S.objL||S.det||S.dom?p:semBugiganga(p,S);return comSemente(S.seed,()=>{const k0=S.tr3||(S.tr3=e.k),el={},t=S.txt||'';let H=p.H,ref=p.ref,hd=p.hd;
 const bic=w=>{try{return!!descreve(w).bicho}catch{return false}};if(S.vil)el.V=p.el.V;
 const gera=(k,X0,cap)=>{const c={},X=X0||(S.x?S.x.join(' ').replace(/\s+(perdid|desaparecid|sumid|roubad)[oa]s?\b.*$/i,''):''),xw=X.split(' ').slice(1).join(' '),xf=/^as? /.test(X);if(k==='porta'){const w=xw.split(' ')[0];c.xa=bic(xw)||papelDe(sa(w));c.xv=c.xa;c.XA=cap2(w);if(c.xa)el[c.XA]=xw}
 if(k==='treino')el.V=S.lugar==='cozinha'||/cozin|chef/.test(sa(S.quer))?'cozinheiro com bigode':'homem com bigode e terno';if(k==='recolhido')el.V=el.V||'vovô com barba e capa azul';
 if(k==='desenho'||k==='sala'){const w=(S.ali?.w||(sa(t.replace(new RegExp('\\b'+S.her.w+'\\b','i'),'')).match(LACO)||[])[0]||'criança').toLowerCase(),lf=/a$|mae|filha/.test(sa(w))&&!/crianca/.test(sa(w));c.LA=cap2(w);c.L=(lf||/crian/.test(sa(w))?'a ':'o ')+w;c.lf=lf;el[c.LA]=/^(mae|mulher|esposa)/.test(sa(w))?'mulher':/^(pai|marido)/.test(sa(w))?'homem':(lf?'menina com cabelo castanho e vestido amarelo':'menino com cabelo castanho e camisa verde')}
 if(k==='fita'){const f=/as$|irmãs/.test(S.her?.w||'');c.A1=f?'Nina':'Téo';c.A2=f?'Malu':'Caio';c.o2=f?'a':'o';c.Um=f?'A outra':'O outro';const m=t.match(/por (?:causa|conta) (d\S+)\s+(.+?)[.!]*$/i);c.dZ=m?(m[1]+' '+m[2]).toLowerCase():'de uma besteira';el[c.A1]=f?'menina com cabelo ruivo e vestido azul':'menino com cabelo ruivo e camisa azul';el[c.A2]=f?'menina com cabelo preto e vestido amarelo':'menino com cabelo preto e camisa amarela';H=ref=c.A1;hd=el[c.A1]}
 if(k==='atalho'){const m=!cap&&t.match(/([A-ZÀ-Ý][a-zà-ÿ]{2,}) e (?:([ao]) )?([A-ZÀ-Ý][a-zà-ÿ]{2,})/);let f2;if(m){H=ref=m[1];c.A2=m[3];f2=FEMN(m[3])||m[2]==='a'}else{const f=cap?p.fem:/duas/i.test(t);if(!cap)H=ref=f?'Nina':'Téo';c.A2=['Malu','Caio','Sofia','Beto'].filter(n=>n!==H&&FEMN(n)===!!f)[0]||'Beto';f2=f}el[c.A2]=f2?'menina com cabelo preto e camisa amarela':'menino com cabelo preto e camisa amarela';if(!cap&&!S.her)hd=FEMN(H)?'menina':'menino'}
 const Xs=/^[oa]s /.test(X),lc='@'+((!cap||k!=='atalho')&&!(k==='desenho')&&NOMEPRE[S.lugar]||({pegadas:'casa assombrada',atalho:'floresta',sala:'escola',desenho:'sala',treino:'palco',segredo:'floresta'})[k]||'praça').toLowerCase()+(S.ceu==='noite'?' noite':'');
 const E=(S.tema?.E||t).trim().replace(/[.!]+$/,'').replace(/^((?:um|uma|o|a)\s+\S+)\s+que\s+/i,'$1 '),kk=S.tema?.k||(t.match(/(?:descobr|encontr|ach)\w*\s+((?:um|uma)\s+.+?)[.!]*$/i)||[])[1]||'aquilo';
 let tx=TS[k](c);const M={X,Xc:X?cap2(X):'',xo:xf?'a':'o',XEla:xf?'Ela':'Ele',lc,q:S.quer||'',Y:S.dote||'',Ec:E?cap2(E):'',k:kk.replace(/^um /,'o ').replace(/^uma /,'a '),L:c.L||'',Lc:c.L?cap2(c.L):'',Lo:c.lf?'a':'o',sumiu:Xs?'sumiram':'sumiu',voltou:Xs?'voltaram':'voltou',x:X};tx=tx.replace(/\{(X|Xc|xo|XEla|lc|q|Y|Ec|k|L|Lc|Lo|sumiu|voltou|x)\}/g,(m,a)=>M[a]).replace(/@[^;|\n]*/g,m=>m.replace(/( (?:noite|manhã|tarde|chuva))(?= (?:noite|manhã|tarde|chuva)\b)/g,''));
 if(S.min<=1&&!S.longo)tx=tx.split('\n').filter(l=>l[0]!=='°').join('\n');tx=tx.replace(/^°/gm,'');if(ref!==p.ref)tx=tx.replace(/(^|\n)([^|\n]*)/g,(m,a,b)=>a+b.replace(/\{H\}/g,ref));return p.sx(tx)};
 let tx=gera(k0);
 // vídeo longo: capítulos completos com o mesmo herói, em vez de encher a história
 const hum=!bic(S.her?.w||'')&&!['fita'].includes(k0),fila=hum?embar(['atalho','porta','recolhido','semforca',...(S.g==='Comédia'||S.g==='Fofura'?[]:['pegadas'])].filter(k=>k!==k0&&!(k==='recolhido'&&S.vil))):[],LG=['Algum tempo depois, {H} já achava que tinha visto de tudo.','Os meses passaram. {H} mudou um pouco.','No ano seguinte, a vida de {H} virou de novo.','Dizem que cada um tem mais de uma história. {H} teve.'];let nc=1;
 while(S.min>1&&fila.length&&segN(tx)<S.min*60-34){const k=fila.shift(),l=LG[(nc-1)%4].replace('{H}',ref),x=gera(k,({porta:p.fem?'a cachorra':'o cachorro',recolhido:'a música da cidade',semforca:'a coragem'})[k],1);nc++;tx+='\n'+cap2(l)+' | @campo tarde; H andar; !distante\n'+x}
 for(const n in ELE3)if(new RegExp('(^|[^\\wÀ-ÿ])'+n+' [a-zà-ÿ]|[:! ]'+n+'(?![\\wÀ-ÿ])','m').test(tx.replace(/(^|\n)[^|\n]*/g,'$1'))&&!el[n]&&n!==H)el[n]=ELE3[n];
 if(S.xi&&!['porta','recolhido','semforca'].includes(k0)){S.x=null;S.alvo=null;delete S.xi}hd=FAM3[sa(hd||'')]||hd;for(const n in el)el[n]=FAM3[sa(el[n])]||el[n];S.trama=k0;return{...p,nova:true,semD:1,serio:1,tx,extra:[],tit:TIT3[k0],ch:TIT3[k0],el,H,ref,hd,dk:'nenhum',O:{n:'',g:'m',m:'nenhum'},D:{n:'',a:''}}})};
// nas outras tramas, marca e objeto que ninguém pediu saem da história quando dá para tirar sem furar o enredo
function semBugiganga(p,S){const w=x=>sa(x||'').split(' ')[0].slice(0,6),o=w(p.O?.n),d=w(p.D?.n);if(p.nova||!o)return p;const l=p.tx.split('\n'),f=l.filter(x=>{const n=sa(x.split('|')[0]);return x.startsWith('###')||!(o&&n.includes(o)||d&&n.includes(d))});return f.length>=14&&l.length-f.length<=5?{...p,tx:f.join('\n'),semD:1,dk:'nenhum'}:p}
