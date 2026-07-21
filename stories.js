// Histórias do Tonecas — story data (PT-PT, age 5)
// Faces live in assets/faces/<id>.png — Tonecas expression icons used as answer choices.
const FACES = ['feliz','triste','zangado','assustado','surpreendido','orgulhoso','envergonhado','nervoso','frustrado','ciumento','sozinho','grato'];

const FACE_SAY = {
  feliz:'Feliz', triste:'Triste', zangado:'Zangado', assustado:'Assustado',
  surpreendido:'Surpreendido', orgulhoso:'Orgulhoso', envergonhado:'Envergonhado',
  nervoso:'Nervoso', frustrado:'Frustrado', ciumento:'Com ciúmes', sozinho:'Sozinho', grato:'Grato'
};

// Each story: 2 pages, emotion question (2×2 faces), coping question (3 stacked cards).
const STORIES = [
  {
    id:'s1', title:'O Balão Vermelho',
    pages:[
      {img:'p1', say:'O Tonecas foi à feira com o pai. O pai deu-lhe um balão vermelho, grande e brilhante. Era o balão mais bonito de todos!'},
      {img:'p2', say:'De repente, veio um vento traquina... Zás! O balão escapou-se e voou para o céu, cada vez mais alto, até desaparecer.'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'triste', options:['triste','zangado','surpreendido','feliz'] },
    coping:{ ask:'O que pode o Tonecas fazer para se sentir melhor?', options:[
      {img:'c1', say:'Respirar fundo e ir brincar com outra coisa', good:true},
      {img:'c2', say:'Gritar e espernear'},
      {img:'c3', say:'Ficar triste o resto do dia todo'}
    ]}
  },
  {
    id:'s2', title:'A Torre Caiu',
    pages:[
      {img:'p1', say:'O Tonecas passou a manhã inteira a construir uma torre de blocos. Era alta como uma girafa! Faltava só uma peça...'},
      {img:'p2', say:'Tlim! A torre abanou... e caiu toda no chão! Tanto trabalho, para nada!'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'frustrado', options:['frustrado','feliz','grato','assustado'] },
    coping:{ ask:'E agora, o que pode ele fazer?', options:[
      {img:'c1', say:'Fazer uma pausa e tentar outra vez', good:true},
      {img:'c2', say:'Atirar os blocos todos ao ar'},
      {img:'c3', say:'Nunca mais brincar com blocos'}
    ]}
  },
  {
    id:'s3', title:'Brincam Sem Mim',
    pages:[
      {img:'p1', say:'No recreio, o Tonecas viu os amigos Martim e Dinis a jogar à apanhada. Riam-se muito!'},
      {img:'p2', say:'O Tonecas chegou perto, mas eles continuaram a jogar sem o convidar. O Tonecas ficou ali parado, sozinho.'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'sozinho', options:['sozinho','feliz','orgulhoso','zangado'] },
    coping:{ ask:'O que pode ele fazer?', options:[
      {img:'c1', say:'Perguntar com um sorriso: posso brincar convosco?', good:true},
      {img:'c2', say:'Ir embora a chorar'},
      {img:'c3', say:'Empurrar o Martim'}
    ]}
  },
  {
    id:'s4', title:'A Grande Corrida',
    pages:[
      {img:'p1', say:'O Tonecas treinou todas as semanas para a corrida da escola. Corria pelo parque como um foguete!'},
      {img:'p2', say:'No grande dia, correu, correu, correu... e GANHOU! Nem conseguia parar de sorrir!'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'orgulhoso', options:['orgulhoso','envergonhado','assustado','triste'] },
    coping:{ ask:'O Tonecas ganhou! O que faz um verdadeiro campeão a seguir?', options:[
      {img:'c1', say:'Dar os parabéns aos amigos que também correram', good:true},
      {img:'c2', say:'Gozar com quem perdeu'},
      {img:'c3', say:'Gritar a toda a gente: sou o melhor!'}
    ]}
  },
  {
    id:'s5', title:'A Trovoada',
    pages:[
      {img:'p1', say:'Era noite e o Tonecas estava na cama, quentinho. Lá fora, o céu ficou escuro e zangado.'},
      {img:'p2', say:'CABRUM! Um trovão enorme fez tremer a janela! O Tonecas escondeu-se debaixo dos lençóis.'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'assustado', options:['assustado','feliz','grato','orgulhoso'] },
    coping:{ ask:'O que pode o Tonecas fazer para se sentir seguro?', options:[
      {img:'c1', say:'Abraçar o seu peluche e respirar devagarinho', good:true},
      {img:'c2', say:'Ficar acordado a noite toda'},
      {img:'c3', say:'Esconder-se dentro do armário'}
    ]}
  },
  {
    id:'s6', title:'O Vaso Partido',
    pages:[
      {img:'p1', say:'O Tonecas jogava à bola dentro de casa — coisa que não devia! A bola voou... e CRÁ! Partiu o vaso preferido da mãe.'},
      {img:'p2', say:'O coração do Tonecas bateu muito depressa. Ele olhou para os cacos. E agora?, pensou ele.'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'envergonhado', options:['envergonhado','orgulhoso','feliz','surpreendido'] },
    coping:{ ask:'O que deve o Tonecas fazer?', options:[
      {img:'c1', say:'Contar a verdade à mãe e ajudar a limpar', good:true},
      {img:'c2', say:'Esconder os cacos debaixo do tapete'},
      {img:'c3', say:'Dizer que foi o gato'}
    ]}
  },
  {
    id:'s7', title:'O Presente do Irmão',
    pages:[
      {img:'p1', say:'Era o aniversário do irmão do Tonecas. Ele recebeu um comboio enorme, com carruagens e tudo!'},
      {img:'p2', say:'O Tonecas olhava para o comboio e apertava os punhos. Eu também queria um!, resmungou baixinho.'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'ciumento', options:['ciumento','grato','assustado','surpreendido'] },
    coping:{ ask:'O que pode o Tonecas fazer com este sentimento esquisito?', options:[
      {img:'c1', say:'Dizer à mãe: estou com ciúmes, e falar sobre isso', good:true},
      {img:'c2', say:'Partir o comboio do irmão'},
      {img:'c3', say:'Ficar de trombas o dia inteiro'}
    ]}
  },
  {
    id:'s8', title:'A Primeira Aula de Natação',
    pages:[
      {img:'p1', say:'Hoje era a primeira aula de natação do Tonecas! A piscina era ENORME e a água parecia muito, muito azul.'},
      {img:'p2', say:'Na beira da piscina, as pernas do Tonecas tremiam um bocadinho. E se a água fosse fria? E se ele afundasse?'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'nervoso', options:['nervoso','feliz','zangado','orgulhoso'] },
    coping:{ ask:'O que pode ajudar o Tonecas?', options:[
      {img:'c1', say:'Dar a mão ao treinador e entrar devagarinho', good:true},
      {img:'c2', say:'Fugir a correr para o balneário'},
      {img:'c3', say:'Recusar-se a entrar na água'}
    ]}
  },
  {
    id:'s9', title:'O Amigo que Caiu',
    pages:[
      {img:'p1', say:'O Tonecas e a amiga Leonor brincavam no parque. A Leonor corria para o escorrega quando... ai!'},
      {img:'p2', say:'A Leonor tropeçou e caiu! O joelho começou a doer-lhe e os olhos encheram-se de lágrimas.'}
    ],
    emotion:{ ask:'Como se sente a Leonor?', correct:'triste', options:['triste','feliz','orgulhoso','surpreendido'] },
    coping:{ ask:'O que pode o Tonecas fazer para ajudar?', options:[
      {img:'c1', say:'Ajudá-la a levantar-se e chamar um adulto', good:true},
      {img:'c2', say:'Rir-se do joelho esfolado'},
      {img:'c3', say:'Continuar a brincar sozinho'}
    ]}
  },
  {
    id:'s10', title:'A Surpresa da Avó',
    pages:[
      {img:'p1', say:'A avó do Tonecas chegou com uma caixa misteriosa. Lá dentro estava um bolo de chocolate — o preferido do Tonecas — feito por ela!'},
      {img:'p2', say:'O bolo cheirava tão bem! A avó tinha acordado cedo só para o fazer. O coração do Tonecas ficou quentinho.'}
    ],
    emotion:{ ask:'Como se sente o Tonecas?', correct:'grato', options:['grato','ciumento','zangado','assustado'] },
    coping:{ ask:'Como pode o Tonecas mostrar que está grato?', options:[
      {img:'c1', say:'Dar um grande abraço e dizer: obrigado, avó!', good:true},
      {img:'c2', say:'Comer o bolo todo sem partilhar'},
      {img:'c3', say:'Pedir logo outro bolo'}
    ]}
  }
];
