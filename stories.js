/* [titulo, historia, solucao] — 15 historias por nivel (45 no total) */
const D = {
  "facil": [
    [
      "Banco Imobiliário",
      "Um homem empurra o carro até um hotel e, na hora, fica falido. O que aconteceu?",
      "Ele está jogando Banco Imobiliário: o peão (o carro) parou numa propriedade com hotel e ele não conseguiu pagar o aluguel."
    ],
    [
      "O Baixinho do Elevador",
      "Um homem mora no 10º andar. Quando chove, sobe de elevador até o 10º. Quando faz sol, sobe só até o 7º e vai a pé. Por quê?",
      "Ele é baixinho e só alcança o botão do 7º. Nos dias de chuva, usa o guarda-chuva para apertar o do 10º."
    ],
    [
      "Campo Aberto",
      "Um homem é encontrado morto num campo aberto, com uma mochila fechada nas costas. Não há mais ninguém por perto. O que aconteceu?",
      "Era um paraquedista. O paraquedas (a mochila) não abriu."
    ],
    [
      "O Copo d'Água",
      "Um homem entra num bar e pede um copo d'água. O barman saca uma arma e aponta para ele. O homem agradece e vai embora. Por quê?",
      "O homem estava com soluço. O susto curou o soluço e a água deixou de ser necessária."
    ],
    [
      "Três Curvas",
      "Um homem sai de casa, vira à esquerda três vezes e encontra dois homens mascarados. O que está acontecendo?",
      "Ele é jogador de beisebol. Ao dar a volta nas bases, encontra o receptor e o árbitro, ambos de máscara."
    ],
    [
      "Fósforo no Deserto",
      "Um homem é encontrado morto no deserto, sem roupa, com um palito de fósforo queimado na mão. Não há pegadas por perto. O que aconteceu?",
      "Ele estava num balão em pane. Para evitar a queda, os passageiros sortearam palitos: quem tirasse o menor pulava, sem roupa e sem peso. Ele tirou o menor."
    ],
    [
      "O Faroleiro",
      "Um homem apaga uma luz, vai dormir e, durante a noite, várias pessoas morrem por causa disso. O que aconteceu?",
      "Ele era faroleiro e apagou a luz do farol. Um navio, sem enxergar as rochas, naufragou."
    ],
    [
      "Aquário",
      "Duas vítimas são encontradas numa casa, em meio a cacos de vidro e uma poça d'água. Não há sinal de invasão nem de luta. O que aconteceu?",
      "Eram dois peixes de aquário. O gato da casa derrubou o aquário."
    ],
    [
      "Sem Paraquedas",
      "Um homem salta de um avião a três mil metros, sem paraquedas, e sai ileso. Como?",
      "O avião estava parado no chão."
    ],
    [
      "Fotografia",
      "Um homem atira na esposa, a mergulha na água e a pendura na parede. Depois os dois saem para jantar juntos. Como?",
      "Ele é fotógrafo: fez a foto (atirou), revelou o filme no líquido e pendurou a imagem."
    ],
    [
      "Telefone Mudo",
      "Um homem atende o telefone, ouve só silêncio, desliga e corre para fora de casa. Segundos depois, a casa explode. Por quê?",
      "Havia vazamento de gás. Ele sentiu o cheiro ao atender e saiu na hora; a faísca do toque seguinte do telefone provocou a explosão."
    ],
    [
      "Pegadas na Neve",
      "Uma mulher é encontrada morta no meio de um campo coberto de neve. Há pegadas que chegam até ela, mas nenhuma que saia. Como o assassino foi embora?",
      "Ele chegou de helicóptero e foi embora pelo ar. As pegadas eram apenas as dele ao caminhar até a vítima."
    ],
    [
      "O Guarda-Chuva",
      "Um homem caminha por uma rua durante uma chuva forte, sem guarda-chuva nem chapéu. Suas roupas ficam encharcadas, mas nenhum fio de cabelo molha. Como?",
      "Ele é careca."
    ],
    [
      "A Janela Fechada",
      "Um homem é encontrado morto sob uma janela fechada. No chão há água e cacos de vidro. O que aconteceu?",
      "Um vaso ou aquário caiu e quebrou; a vítima era um peixe."
    ],
    [
      "Os Três Homens no Bar",
      "Três homens entram em um bar. Dois pedem bebidas e saem vivos; o terceiro pede a mesma coisa e morre. Por quê?",
      "Eram irmãos siameses que compartilhavam o mesmo corpo — ou, na versão clássica de enigma, o terceiro bebeu por último quando o gelo envenenado derreteu."
    ]
  ],
  "media": [
    [
      "Casa Trancada",
      "Um homem é encontrado morto, com um grande ferimento no peito, numa casa trancada. Não há nenhuma arma no local. O que aconteceu?",
      "A arma era uma estaca de gelo, que derreteu depois do crime e não deixou rastro."
    ],
    [
      "O Ponche",
      "Numa festa, vinte pessoas bebem do mesmo ponche e só uma morre. Por quê?",
      "O veneno estava no gelo do ponche. Ela foi a última a beber, quando o gelo já tinha derretido."
    ],
    [
      "Bloco de Gelo",
      "Um homem é encontrado enforcado num porão vazio, pendurado numa viga a três metros do chão, sem nada por perto para ter subido. Como ele chegou lá?",
      "Ele subiu num grande bloco de gelo, que derreteu e sumiu."
    ],
    [
      "Assalto Sem Medo",
      "Um homem entra num banco, manda todos levantarem as mãos e sai com sacos de dinheiro. Ninguém se assusta nem chama a polícia. Por quê?",
      "Era a gravação de um filme, e as notas eram falsas."
    ],
    [
      "A Ligação da Meia-Noite",
      "Uma mulher liga para a polícia dizendo que encontrou o marido morto. Quando os policiais chegam, prendem a própria mulher. Por quê?",
      "Ela disse ao telefone o endereço ou detalhes de um local onde nunca havia estado, entregando que foi ela quem cometeu o crime."
    ],
    [
      "O Elevador Vazio",
      "Uma mulher entra sozinha num elevador no térreo. Quando as portas se abrem no décimo andar, há um homem morto lá dentro. Como isso é possível?",
      "O elevador tinha duas portas opostas. O homem entrou pela porta traseira em um andar intermediário e morreu antes de chegar ao décimo."
    ],
    [
      "A Carta Sem Remetente",
      "Um homem recebe uma carta sem remetente, lê apenas uma frase e chama a polícia. A carta não contém ameaça. O que o fez ligar?",
      "A frase dizia: 'O portão dos fundos continua aberto'. Como ele havia trancado antes de viajar, soube que havia um invasor em sua casa."
    ],
    [
      "O Copo Quebrado",
      "Um homem encontra um copo quebrado no chão e chama a polícia. Não há ninguém ferido e nada foi roubado. Por que aquilo era tão grave?",
      "O homem era cego e deixava o copo sempre no mesmo lugar da mesa para se orientar. Ao encontrá-lo quebrado no chão, soube que alguém havia invadido a casa."
    ],
    [
      "O Bilhete no Espelho",
      "Uma mulher encontra a frase 'Não olhe para trás' escrita no espelho embaçado do banheiro. Ela obedece e sobrevive. Por quê?",
      "Havia um invasor escondido atrás dela que escreveu o aviso — ou ela viu o reflexo de alguém e saiu pela porta à frente sem demonstrar que percebeu."
    ],
    [
      "Música no Circo",
      "Um homem entra num circo, ouve a música parar e morre na hora. O que aconteceu?",
      "Ele era o equilibrista cego que andava na corda bamba. A música servia para avisá-lo quando chegava ao fim da corda; o operador parou cedo demais e ele caiu."
    ],
    [
      "O Quarto Sem Janelas",
      "Um homem acorda trancado em um quarto sem janelas, com apenas uma mesa e um espelho. Como ele consegue escapar?",
      "Ele olha no espelho e vê o que viu; com o 'serrote' (viu/serrou) corta a mesa ao meio, junta as duas metades para formar um 'inteiro' (buraco/saída) — clássico enigma de trocadilho!"
    ],
    [
      "A Herança do Rei",
      "Um rei deixa toda sua fortuna para o filho cujo cavalo chegar por último à cidade vizinha. Os dois irmãos ficam parados na estrada por dias, até que um velho lhes diz uma frase e ambos saem disparados. O que ele disse?",
      "'Troquem de cavalos.' Como o prêmio iria para o dono do cavalo mais lento, cada um passou a correr o mais rápido possível com o cavalo do irmão."
    ],
    [
      "O Bilhete do Trem",
      "Um homem volta de viagem de trem com a esposa. No meio do caminho, ela cai do trem e morre, mas ele não puxa o freio de emergência. Mesmo assim, é preso por assassinato. Como descobriram?",
      "Ele havia comprado duas passagens de ida, mas apenas uma de volta — provando que já planejava voltar sozinho."
    ],
    [
      "Serragem no Chão",
      "Um anão entra num quarto de hotel, vê serragem espalhada no chão e se mata. Por quê?",
      "Ele trabalhava num circo como o homem mais baixo do mundo. Seu rival serrou os pés de sua cama e de seus móveis para fazê-lo acreditar que havia crescido e perdido o emprego."
    ],
    [
      "O Restaurante na Ilha",
      "Um homem entra num restaurante à beira-mar, pede carne de gaivota, dá uma mordida, sai e tira a própria vida. Por quê?",
      "Anos antes, sobreviveu a um naufrágio onde lhe disseram que a carne que comia era de gaivota. Ao provar o sabor verdadeiro, percebeu que havia comido carne humana."
    ]
  ],
  "dificil": [
    [
      "O Enterro",
      "Um homem vai a um enterro, se apaixona por uma mulher que nunca tinha visto e, uma semana depois, mata a irmã dela. Por quê?",
      "Ele esperava reencontrar a mulher no enterro da irmã, o único lugar onde sabia que ela estaria."
    ],
    [
      "Sopa de Albatroz",
      "Um homem pede sopa de albatroz num restaurante, prova uma colher, pergunta se é mesmo albatroz, ouve que sim e se mata. Por quê?",
      "Antes, num naufrágio, serviram a ele uma 'sopa de albatroz' que na verdade era feita da carne do seu companheiro, e ele sobreviveu assim. Ao provar a verdadeira, percebeu o que tinha comido."
    ],
    [
      "A Caixa Fechada",
      "Uma caixa é encontrada trancada por dentro. Dentro dela há um homem morto e nenhuma entrada de ar. A polícia não encontra ferramentas nem sinais de luta. Como ele morreu?",
      "A caixa era um caixão lacrado; o homem havia sido enterrado vivo após ser declarado morto por engano."
    ],
    [
      "O Voo Cancelado",
      "Um homem chega ao aeroporto, descobre que seu voo foi cancelado e comemora. Pouco depois, é preso. Por quê?",
      "Ele havia planejado um crime usando aquele voo como álibi. O cancelamento provou que não poderia estar no local que alegava."
    ],
    [
      "A Testemunha Invisível",
      "Um homem afirma que viu o assassino, mas a polícia descobre que ele estava sozinho numa sala sem janelas e sem câmeras. Ele não está mentindo. Como?",
      "Ele é cego e reconheceu o assassino pela voz; 'viu' foi usado no sentido de identificar, não de enxergar."
    ],
    [
      "O Último Degrau",
      "Um homem cai de uma escada de vinte degraus e morre. A perícia conclui que ele não caiu do alto. Como isso é possível?",
      "Ele caiu do último degrau, mas bateu a cabeça numa quina de pedra. A altura não foi o fator determinante."
    ],
    [
      "O Pacote no Meio do Campo",
      "Um homem é encontrado morto no meio de um campo deserto segurando um pacote fechado. Não há pegadas nem sinais de luta ao redor. O que há dentro do pacote?",
      "Um paraquedas que não abriu."
    ],
    [
      "A Mulher no Carro",
      "Uma mulher é encontrada morta dentro de um carro trancado por dentro, sem marcas de violência e sem nenhuma arma no interior. Como ela foi baleada?",
      "O carro era um conversível e estava com a capota aberta quando o atirador disparou."
    ],
    [
      "A Ligação Errada",
      "Um homem liga para um número, ouve alguém dizer 'Alô', pede desculpas dizendo que ligou errado e desliga. Naquela noite, mata uma pessoa. Por quê?",
      "Ele queria confirmar se a vítima já havia chegado em casa antes de ir até lá cometer o crime."
    ],
    [
      "O Gelo no Copo",
      "Dois amigos pedem a mesma bebida em um bar. Um bebe tudo de uma vez e sobrevive; o outro bebe aos poucos e morre envenenado. Como?",
      "O veneno estava congelado dentro dos cubos de gelo. Quem bebeu rápido engoliu a bebida antes de o gelo derreter."
    ],
    [
      "A Foto da Família",
      "Um detetive olha uma foto de casal na parede de uma casa onde ocorreu um crime e prende o marido imediatamente. O que ele viu na foto?",
      "A foto mostrava o marido e a esposa juntos em uma viagem que ele afirmava ter feito sozinho — ou a data/sombra na foto contrariava seu álibi."
    ],
    [
      "O Mergulhador na Floresta",
      "Um homem vestido com roupa completa de mergulho, cilindro de oxigênio e nadadeiras é encontrado morto no meio de uma floresta queimada, longe do mar. O que aconteceu?",
      "Ele estava mergulhando no oceano quando um avião de combate a incêndios recolheu água do mar com um tanque gigante, levando-o junto e despejando-o sobre a floresta em chamas."
    ],
    [
      "O Túnel do Trem",
      "Um homem que havia acabado de recuperar a visão viaja de trem pela primeira vez. Quando o trem entra em um túnel escuro, ele entra em pânico e pula do vagão. Por quê?",
      "Ele achou que havia ficado cego novamente."
    ],
    [
      "Cinco Pedaços de Carvão",
      "Cinco pedaços de carvão, uma cenoura e um cachecol estão jogados no gramado de um quintal. Ninguém os colocou ali por maldade, mas há uma explicação lógica. Qual?",
      "Eram os restos de um boneco de neve que derreteu com o sol."
    ],
    [
      "A Janela do Hotel",
      "Um homem abre a janela de seu quarto de hotel, olha para fora, fecha a janela e imediatamente telefona para a recepção denunciando um assassinato no quarto vizinho. Como ele soube?",
      "Ele morava em um país muito frio: a janela do quarto vizinho estava aberta em pleno inverno, indicando que alguém havia aberto para ventilar ou fugir após cometer um crime — ou ele viu pela janela que o hóspede vizinho disse que iria sair, mas as luzes e a silhueta não batiam."
    ]
  ]
};
