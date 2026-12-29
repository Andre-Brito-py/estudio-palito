// ===== MAIS TRAMAS GERAIS: roubo, culpa, invasão, dom pessoal, dupla =====
TCOI.pararam.so=1;
TCOI.roubo={t:w=>`Quem levou ${w.as} ${w.xs}`,r:/roub|ladr|sumi|desaparec|vilao|levou|levar|defeito|estragad|quebrad|nao (abre|funciona|serve)|inutil|ao contrario|amaldic/,f:(w,c)=>`${w.A} ${w.minha} ${w.v('veio','vieram')} com defeito. | @praça; ${c.eu(1)}; H facepalm ~defeito; *fumaca H ~defeito; !medio H
Funciona ao contrário. | H bananeira ~contrário; #trombone ~contrário; !medio H
Ninguém trocou. Falaram que eu me acostumava. | Prefeito ombros ~trocou; !medio Prefeito
###
Uma noite, sumiram ${w.f?'todas':'todos'}. | @cidade noite; *trevas ~sumiram; #vidro ~sumiram; V furtivo; !aberto
De manhã, a cidade não sabia o que fazer com as mãos. | @praça manhã; M ombros ~mãos; !aberto
Só sobrou ${w.a} ${w.minha}. {Vc} nem quis levar. | H assustar ~sobrou; #triste ~levar; !medio H
Aí eu pensei: se funciona ao contrário, aponta para o lado errado. | H pensar ~pensei; *ideia H ~errado; #ding ~errado; !close H
Então eu fui para o outro. | @cidade; H andar ~fui; !medio H
Toda vez que ${w.ela} ${w.v('falhava','falhavam')}, eu chegava mais perto. | @floresta; H furtivo ~perto; #misterio ~perto; !medio H
Até que ${w.ela} ${w.v('pifou','pifaram')} de vez, na frente de uma caverna. | @caverna; H assustar ~caverna; *fumaca H ~vez; !medio H
{Vc} estava em cima de uma montanha de ${w.xs}. | V sentar; ${c.p('V',3)}; H assustar; #tadum; !aberto
Provava ${w.uma}, jogava fora, provava ${w.f?'outra':'outro'}. | V bravo ~fora; !medio V
Nenhum${w.f?'a':''} funciona em mim, falou. | V chorar ~funciona; #triste ~mim; !close V
Eu entendi na hora. Eu também era assim. | H concordar ~entendi; H vergonha ~assim; !close H
Então eu entreguei ${w.a} ${w.minha}. | H mostrarobj ~entreguei; V parado; !aberto
E, pela primeira vez, funcionou certo. | *luzdivina V ~funcionou; V assustar ~certo; #ding ~certo; !medio V
${c.fim({feliz:`Defeito com defeito dá certo. | V rir; H rir; *coracoes ~certo; !aberto
De noite, a gente devolveu porta por porta. | @cidade noite; V andar; H andar; #toctoc ~porta; !aberto
Agora tem uma placa na oficina: consertamos tudo, menos a gente. | +placa; V acenar; H joia ~menos; !aberto`,triste:`A cidade recebeu tudo de volta. E prendeu quem combinava comigo. | @masmorra; V sentar; H chorar ~combinava; #triste ~prendeu; !aberto
Toda sexta, eu levo ${w.a} ${w.minha} até aquela janela. | @cidade noite; +janela; H andar ~levo; !medio H
De longe, ainda funciona. | *luzdivina ~funciona; H acenar ~longe; #triste; !medio H`,virada:`Aí eu vi o que estava escondido embaixo da montanha. | V vergonha ~escondido; *rachadura ~embaixo; !aberto
Uma porta, tremendo. | +porta; *tremor ~tremendo; H assustar ~porta; #grave ~tremendo; !medio H
Eu não roubei, {v} falou. Eu estava fazendo peso. | V negar ~roubei; H assustar ~peso; #tadum ~peso; !aberto`})}`};
TMUN.culpa={t:'A culpa é minha',f:c=>`Começou numa terça-feira. E a culpa é minha. | @praça; H vergonha ~culpa; #misterio ~culpa; !close H
Eu tinha perdido uma bolinha azul. | H procurar ~perdido; !medio H
Aí eu desejei que nada fosse normal até eu achar. | @quarto noite; H rezar ~desejei; +janela; *estrelacadente ~desejei; !medio H
No dia seguinte, a cidade acordou assim. | @praça manhã; M assustar ~acordou; H assustar ~assim; !aberto
Eu nunca contei para ninguém. | H silencio ~nunca; #misterio; !close H
###
Procurei embaixo da cama, no bueiro e no cachorro. | @cidade; H procurar ~procurei; Rex sentar; !aberto
O cachorro ficou ofendido. | Rex rugir ~ofendido; #latido ~ofendido; !medio Rex
Ontem, eu vi um menino jogando sozinho atrás da escola. | @parquinho; Nico chutar ~jogando; H assustar ~sozinho; !aberto
Com uma bolinha azul. | -; +bola; #tadum ~azul
Achei faz tempo, ele falou. É a única coisa que eu tenho. | Nico sussurrar ~única; #triste ~tenho; !close Nico
Era só pegar de volta, e a cidade voltava ao normal. | H pensar ~pegar; #coracao ~normal; !close H
${c.fim({feliz:`Posso jogar também?, eu perguntei. | H chamar ~jogar; Nico assustar ~também; !aberto
No terceiro gol, a cidade voltou ao normal. | H chutar ~gol; Nico comemorar ~gol; *magico ~voltou; #vitoria ~voltou; !aberto
Eu não tinha perdido uma bolinha. | H pensar ~perdido; !close H
Eu tinha perdido com quem jogar. | Nico rir; H rir ~jogar; *coracoes ~jogar; !aberto`,triste:`Eu peguei. A cidade inteira comemorou. | H pegar ~peguei; M comemorar ~comemorou; *confete ~comemorou; !aberto
Ele ficou olhando para as mãos vazias. | Nico chorar ~vazias; #triste ~vazias; !medio Nico
E, naquela noite, ele fez um pedido. | @quarto noite; Nico rezar ~pedido; +janela; *estrelacadente ~pedido; #misterio ~pedido; !medio Nico`,virada:`Só que não era a minha. A minha tinha um risco. | H negar ~minha; #erro ~risco; !close H
Então eu olhei em volta, com calma. | @praça; H procurar ~volta; !medio H
A cidade inteira estava procurando alguma coisa. | M procurar ~procurando; H assustar ~inteira; #tadum ~alguma; !aberto`})}`};
TMUN.invasao={t:'Não era um ataque',f:c=>`O prefeito mandou fechar o portão. | @praça; Prefeito apontar ~fechar; #sirene; !medio Prefeito
A cidade não tem portão. | M ombros ~portão; #grilosilencio ~portão; !aberto
O Seu Zé pegou uma vassoura. A Dona Rosa, um pão velho. | =Seu Zé mao vassoura; Seu Zé guarda ~vassoura; Dona Rosa guarda; !aberto
Mas eu reparei numa coisa. | H pensar; *ideia H ~reparei; !close H
{EL} não olhava{N} para a gente. Olhava{N} para trás. | V procurar ~trás; H assustar ~trás; #misterio ~trás; !aberto
###
De noite, eu subi na torre para ver melhor. | @cidade noite; +torre; H escalar ~subi; !medio H
Lá longe, o céu estava preto. E vinha andando. | *trevas ~preto; *raio ~preto; H assustar ~preto; #trovao ~preto; !medio H
Não era uma invasão. Era uma fuga. | H assustar ~fuga; #tadum ~fuga; !close H
A tempestade chegava em dez minutos. | *ventania ~tempestade; #relogio ~dez; #vento; M assustar; !aberto
Eu corri e abri a porta da minha casa. | H correr ~corri; +porta; #porta ~abri; !medio H
{OMAIOR} parou na minha frente. | V andar ~parou; H assustar ~frente; #coracao; !aberto
Entra, eu falei. Limpa o pé. | H chamar ~entra; V assustar ~limpa; !aberto
A Dona Rosa viu, e abriu a dela. Depois a rua inteira. | Dona Rosa chamar ~abriu; M chamar ~rua; !aberto
O vento levou o telhado da prefeitura. | -; *tornado ~vento; +casa; #vento ~levou
Ninguém se machucou. | @sala noite; V sentar; H sentar; !aberto
${c.fim({feliz:`De manhã, {el} conserto{RAM} tudo antes do café. | @praça manhã; V martelar ~consert; M comemorar ~tudo; !aberto
Ficou até melhor. O prefeito ganhou um portão. | Prefeito comemorar ~portão; +porta; #ding ~portão; !medio Prefeito
Ele deixa aberto. | Prefeito acenar; +porta; V acenar; !aberto`,triste:`De manhã, {el} já tinha{N} ido embora. | @praça manhã; H procurar ~ido; #triste ~ido; !medio H
Ficou uma flor na porta de cada casa. | -; +flor; #triste ~flor
Menos na da prefeitura, que não abriu. | Prefeito vergonha ~abriu; #triste; !close Prefeito`,virada:`De manhã, {el} aponto{RAM} para o céu. | @praça manhã; V apontar ~céu; H procurar ~céu; !aberto
A tempestade tinha parado em cima da cidade. | *trevas ~parado; #grave ~parado; M assustar ~cima; !aberto
E agora, olhava para a gente. | *raio ~olhava; H assustar ~olhava; #tadum ~gente; !aberto`})}`};
// alguém com um dom estranho: "um menino que fala com o vento"
const TDOTE=c=>`${c.quem} ${c.Y}. | ${c.lc}; H acenar; *magico H; #misterio; !medio H
${c.ap}
Quando contou, ninguém acreditou. Riram por três dias. | M rir ~riram; H vergonha ~contou; !aberto
Então {H} parou de contar. | H silencio ~contar; !close H
${c.D.pl}
${c.ali}Só fazia isso escondido, embaixo da escada. | ${c.lc}; H furtivo ~escondido; !medio H
O problema é que escondido não dá para treinar. | H facepalm ~treinar; #trombone ~treinar; !medio H
###
Numa sexta-feira, tudo deu errado ao mesmo tempo. | @cidade; *tremor ~errado; M assustar ~tudo; #sirene ~errado; !aberto
Acabou a luz, e a ponte ficou presa no alto. | @cidade noite; +ponte; *trevas ~luz; #erro ~luz; M assustar; !aberto
Com {v} do outro lado, sem conseguir voltar. | V surtar ~outro; +ponte; !aberto
Chamaram o mais forte. Nada. | Tião empurrar ~forte; Tião cair ~nada; #trombone ~nada; !aberto
Chamaram a mais inteligente. Ela pediu um café. | Professora pensar ~inteligente; Professora joia ~café; !medio Professora
${c.D.ut}
{H} respirou fundo, e foi até o meio da praça. | @praça noite; H andar ~foi; M parado; !aberto
Todo mundo estava olhando. | M parado; #coracao; H assustar; !aberto
E {H} fez, na frente de todo mundo. | H magia ~fez; *aura H ~fez; *luzdivina H ~frente; #subida; !medio H
Primeiro, silêncio. | M parado; #grilosilencio; !aberto
Depois, a ponte desceu devagarinho. | +ponte; *magico ~desceu; M comemorar ~devagarinho; #vitoria ~desceu; !aberto
${c.fim({feliz:`{Vc} atravessou correndo, e parou. | V correr ~atravessou; H assustar; !aberto
Eu ri de você, falou. Por três dias. | V vergonha ~ri; H pensar ~três; !aberto
Me ensina? | V ajoelhar ~ensina; H rir ~ensina; *coracoes; !aberto
Hoje, a escada tem fila. | M andar ~fila; H joia; !aberto`,triste:`A cidade bateu palma a noite inteira. | M aplaudir ~palma; #plateia ~palma; !aberto
De manhã, {H} tentou de novo. Não funcionou mais. | @praça manhã; H magia ~tentou; H ombros ~funcionou; #erro ~funcionou; !medio H
Era para usar uma vez só. | H pensar; #triste ~vez; !close H
{H} não se arrepende. Quase nunca. | H acenar ~nunca; #triste ~quase; !close H`,virada:`{Vc} atravessou e chegou bem perto. | V andar ~perto; H assustar; !aberto
Faz de novo, falou, baixinho. | V sussurrar ~novo; !close V
Porque {v} também conseguia. E também se escondia. | V magia ~conseguia; *aura V ~conseguia; H assustar ~também; #tadum ~também; !aberto
Naquela noite, acenderam onze janelas embaixo de onze escadas. | @cidade noite; *luzdivina ~acenderam; +janela; #ding ~janelas; H assustar; !aberto`})}`;
function leDote(txt,her){if(!her)return null;const m=txt.match(/\b(?:um|uma)\s+[a-zà-ÿ]+(?:\s+[a-zà-ÿ]+){0,2}?\s+que\s+((?:consegue|fala|v[eê]|sabe|ouve|sente|l[eê]|pode|voa|nunca|s[oó]|brilha|para|controla|entende|vira|transforma|solta|cospe|conversa|desaparece|adivinha|lembra|move|cura|respira|nasceu com|tem (?:o dom|o poder|poder)|n[aã]o (?:sente|consegue|sabe|dorme|envelhece))(?![a-zà-ÿ])[^.,;!?]*)/i);if(!m)return null;return m[1].trim().replace(/\s+(e|mas|no|na|at[eé])\s+(um|uma|dia|ele|ela|precisa|tem que|vai|ningu[eé]m|todo|n[aã]o)(?![a-zà-ÿ]).*$/i,'')}
// alguém a quem falta o que todos têm: "um menino sem sombra"
function leFalta(txt){const m=txt.match(/\b(um|uma)\s+(menin[oa]|garot[oa]|homem|mulher|rob[oô]|cachorro|gato|rei|princesa|pessoa|[a-zà-ÿ]+)\s+(?:que\s+)?(?:sem|n[aã]o tem|n[aã]o tinha|nasceu sem|que nasceu sem)\s+(?:um |uma |a |o |seu |sua )?([a-zà-ÿ]+)/i);if(!m||/^(querer|parar|fim|graca|medo|luta|violencia|falar|saber|nome|parte|nada|ninguem|que|som|audio|voz)$/.test(sa(m[3]))||!papelDe(sa(m[2])))return null;return{x:m[3].toLowerCase(),fem:/^uma$/i.test(m[1])}}
// dupla improvável: "um robô e uma flor"
const TDUO=c=>`${c.quem} e ${c.al} nunca deviam ter se conhecido. | ${c.lc}; H parado; A2 parado; #misterio ~nunca; !aberto
Moravam em lados diferentes do mesmo muro. | +cerca; H pensar; !medio H
${c.ap}
Um dia, uma bola passou por cima. | +bola; #boing ~bola; H assustar ~cima; !medio H
A bola voltou. Com um bilhete. | +bola; H ler ~bilhete; #ding ~bilhete; !medio H
Estava escrito: de novo. | H rir ~novo; !close H
${c.D.pl}
Jogaram por três semanas sem se ver. | +cerca; H chutar ~jogaram; *notas; !medio H
${c.O.pl}
###
Até que o muro caiu. | *explosao ~caiu; *poeira ~caiu; +pedra; H assustar ~muro; #grave ~caiu; !medio H
E os dois se viram pela primeira vez. | H assustar ~viram; A2 assustar ~viram; #coracao; !aberto
Todo mundo falou que não ia dar certo. | M negar ~certo; !aberto
E, no começo, não deu mesmo. | H escorregar ~começo; A2 facepalm ~mesmo; #trombone ~mesmo; !aberto
${c.O.fa}
{H} falava demais. ${c.Al} não falava nada. | H cantar ~demais; A2 silencio ~nada; !aberto
Aí veio a maior chuva do ano, e levou tudo. | ${c.lc} chuva; H assustar ~chuva; A2 assustar ~levou; *ventania; #trovao ~chuva; !aberto
${c.D.ut}
{H} segurou de um lado. ${c.Al} segurou do outro. | H empurrar ~segurou; A2 empurrar ~outro; *energia; !aberto
${c.O.abrir}
Era exatamente o que faltava nos dois. | H assustar ~faltava; A2 comemorar ~dois; *ideia H; #ding ~dois; !aberto
${c.fim({feliz:`Quando o sol voltou, ninguém reconstruiu o muro. | ${c.lc}; *luzdivina ~sol; M ombros ~muro; !aberto
Fizeram um banco com as pedras. | +banco; H sentar ~banco; A2 sentar ~banco; !aberto
Cabem dois. Sempre tem fila. | M andar ~fila; H rir; !aberto`,triste:`No dia seguinte, ${c.al2} precisou ir embora com a água. | ${c.lc}; A2 sair ~embora; H chorar ~água; #triste ~embora; !aberto
O muro foi reconstruído. | +cerca; #triste ~muro; H parado; !medio H
Toda tarde, uma bola passa por cima. | ${c.lc} tarde; +bola; #boing ~bola; H assustar ~cima; !medio H
Com um bilhete: de novo. | H rir ~novo; H chorar ~novo; !close H`,virada:`Aí {H} viu a data na primeira pedra do muro. | +pedra; H ler ~data; #misterio ~data; !medio H
Embaixo, tinha dois nomes. Os deles. | H assustar ~nomes; A2 assustar ~deles; #tadum ~deles; !aberto
Eles já tinham se conhecido. E já tinham brigado. | *flash ~conhecido; H bravo ~brigado; A2 bravo ~brigado; !aberto
Dessa vez, usaram a pedra de banco. | +banco; H sentar ~banco; A2 rir; !aberto`})}
${c.O.ec}`;
