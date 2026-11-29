import { tr } from '../i18n'

// Verbetes da história da funda. Redação cautelosa: "segundo X", "c.", e `incerto` quando a leitura é provável, não provada.
// Cada verbete cita a fonte; nada aqui sem fonte.
export type Regiao = 'oriente' | 'mediterraneo' | 'americas' | 'asia-pacifico' | 'europa'
export type Uso = 'guerra' | 'caca' | 'pastoreio' | 'esporte' | 'protesto'

export type Verbete = {
  id: string
  /** ano para ordenar; negativo = antes de Cristo */
  ano: number
  data: string
  regiao: Regiao
  usos: Uso[]
  titulo: string
  texto: string
  fonte: string
  incerto?: boolean
}

export const REGIOES: Record<Regiao, string> = {
  oriente: tr('Oriente Próximo e Egito', 'Near East and Egypt'),
  mediterraneo: tr('Mediterrâneo', 'Mediterranean'),
  europa: tr('Europa medieval', 'Medieval Europe'),
  americas: tr('Américas', 'Americas'),
  'asia-pacifico': tr('Ásia e Pacífico', 'Asia and Pacific'),
}

export const USOS: Record<Uso, string> = {
  guerra: tr('guerra', 'war'),
  caca: tr('caça', 'hunting'),
  pastoreio: tr('pastoreio', 'herding'),
  esporte: tr('esporte', 'sport'),
  protesto: tr('protesto', 'protest'),
}

export const VERBETES: Verbete[] = [
  {
    id: 'neolitico',
    ano: -7000,
    data: tr('c. 7000 a.C.', 'c. 7000 BC'),
    regiao: 'oriente',
    usos: ['caca', 'guerra'],
    titulo: tr('Projéteis de argila no Neolítico', 'Clay projectiles in the Neolithic'),
    texto: tr(
      'Fundas de fibra quase nunca se preservam. Bolas ovais de argila e pedra encontradas aos milhares em sítios neolíticos do Oriente Próximo são lidas por muitos arqueólogos como munição de funda. É a leitura mais aceita, não uma prova.',
      'Fiber slings almost never survive. Oval clay and stone balls found by the thousands at Neolithic Near Eastern sites are read by many archaeologists as sling ammunition. It is the most accepted reading, not proof.',
    ),
    fonte: 'Korfmann, M. "The Sling as a Weapon". Scientific American 229 (4), 1973.',
    incerto: true,
  },
  {
    id: 'tutancamon',
    ano: -1325,
    data: tr('c. 1325 a.C.', 'c. 1325 BC'),
    regiao: 'oriente',
    usos: ['guerra', 'caca'],
    titulo: tr('Fundas no túmulo de Tutancâmon', "Slings in Tutankhamun's tomb"),
    texto: tr(
      'Entre os objetos do túmulo do faraó havia fundas de linho trançado. São das mais antigas fundas inteiras conhecidas, preservadas pelo clima seco do Egito.',
      "Among the objects in the pharaoh's tomb were slings of braided linen. They are among the oldest complete slings known, preserved by Egypt's dry climate.",
    ),
    fonte: 'Carter, H. The Tomb of Tut.ankh.Amen, vol. III, 1933.',
  },
  {
    id: 'biblia',
    ano: -1000,
    data: tr('c. séc. X a.C. (tradição)', 'c. 10th c. BC (tradition)'),
    regiao: 'oriente',
    usos: ['guerra', 'pastoreio'],
    titulo: tr('Davi e os canhotos de Benjamim', 'David and the left-handers of Benjamin'),
    texto: tr(
      'A Bíblia hebraica conta que o pastor Davi derrubou Golias com uma pedra de funda, e que a tribo de Benjamim tinha 700 canhotos capazes de acertar um fio de cabelo. São textos religiosos, não relatórios de batalha, mas mostram a funda como arma comum de pastor e de soldado.',
      'The Hebrew Bible says the shepherd David felled Goliath with a sling stone, and that the tribe of Benjamin had 700 left-handers who could hit a hair. These are religious texts, not battle reports, but they show the sling as a common weapon of herders and soldiers.',
    ),
    fonte: tr('1 Samuel 17; Juízes 20:16.', '1 Samuel 17; Judges 20:16.'),
    incerto: true,
  },
  {
    id: 'laquis',
    ano: -701,
    data: tr('701 a.C.', '701 BC'),
    regiao: 'oriente',
    usos: ['guerra'],
    titulo: tr('Fundeiros no cerco de Laquis', 'Slingers at the siege of Lachish'),
    texto: tr(
      'Os relevos do palácio de Senaqueribe, em Nínive, mostram fundeiros assírios em fileiras atrás dos arqueiros no cerco da cidade judaica de Laquis. Escavações no local acharam centenas de pedras de funda.',
      "Reliefs from Sennacherib's palace in Nineveh show Assyrian slingers in ranks behind the archers at the siege of the Judean city of Lachish. Excavations at the site found hundreds of sling stones.",
    ),
    fonte: tr('Relevos de Laquis, British Museum (sala 10b); Ussishkin, D. The Conquest of Lachish by Sennacherib, 1982.', 'Lachish reliefs, British Museum (room 10b); Ussishkin, D. The Conquest of Lachish by Sennacherib, 1982.'),
  },
  {
    id: 'rodes',
    ano: -401,
    data: tr('401 a.C.', '401 BC'),
    regiao: 'mediterraneo',
    usos: ['guerra'],
    titulo: tr('Os fundeiros de Rodes e as glandes de chumbo', 'Rhodian slingers and lead bullets'),
    texto: tr(
      'Na retirada dos Dez Mil, Xenofonte formou um corpo de fundeiros de Rodes. Com balas de chumbo, eles alcançavam mais longe que os fundeiros persas, que usavam pedras grandes. Glandes de chumbo gregas trazem às vezes inscrições como "toma".',
      'During the retreat of the Ten Thousand, Xenophon formed a corps of Rhodian slingers. With lead bullets they outranged the Persian slingers, who used large stones. Greek lead bullets sometimes carry inscriptions such as "take this".',
    ),
    fonte: tr('Xenofonte, Anábase III.3.16-20 e III.4.', 'Xenophon, Anabasis III.3.16-20 and III.4.'),
  },
  {
    id: 'baleares',
    ano: -216,
    data: tr('séc. III a.C.', '3rd c. BC'),
    regiao: 'mediterraneo',
    usos: ['guerra'],
    titulo: tr('Os fundeiros baleares', 'The Balearic slingers'),
    texto: tr(
      'Segundo Diodoro e Estrabão, os habitantes das Baleares levavam três fundas, para distâncias diferentes, e treinavam desde crianças: só comiam o pão que acertassem. Lutaram como mercenários por Cartago, inclusive com Aníbal em Canas (216 a.C.), e depois por Roma.',
      'According to Diodorus and Strabo, the people of the Balearic Islands carried three slings, for different ranges, and trained from childhood: they only ate the bread they hit. They fought as mercenaries for Carthage, including with Hannibal at Cannae (216 BC), and later for Rome.',
    ),
    fonte: tr('Diodoro Sículo V.18; Estrabão III.5.1; Políbio III.113.', 'Diodorus Siculus V.18; Strabo III.5.1; Polybius III.113.'),
  },
  {
    id: 'roma',
    ano: -41,
    data: tr('séc. I a.C. a séc. IV d.C.', '1st c. BC to 4th c. AD'),
    regiao: 'mediterraneo',
    usos: ['guerra'],
    titulo: tr('Roma: funditores e ferimentos', 'Rome: funditores and wounds'),
    texto: tr(
      'Roma usou fundeiros auxiliares (funditores). Glandes de chumbo do cerco de Perúsia (41 a.C.) trazem insultos gravados. O médico Celso descreve como extrair glandes enterradas no corpo, e Vegécio recomenda que todo recruta aprenda a funda.',
      'Rome used auxiliary slingers (funditores). Lead bullets from the siege of Perusia (41 BC) carry engraved insults. The physician Celsus describes how to extract bullets buried in the body, and Vegetius recommends that every recruit learn the sling.',
    ),
    fonte: tr('Celso, De Medicina VII.5.4; Vegécio, Epitoma rei militaris I.16; glandes de Perúsia (CIL XI 6721).', 'Celsus, De Medicina VII.5.4; Vegetius, Epitoma rei militaris I.16; Perusine bullets (CIL XI 6721).'),
  },
  {
    id: 'bastao',
    ano: 1300,
    data: tr('séc. XII a XV', '12th to 15th c.'),
    regiao: 'europa',
    usos: ['guerra'],
    titulo: tr('A funda de bastão', 'The staff sling'),
    texto: tr(
      'Uma funda presa à ponta de um bastão, o fustibalus, lança pedras mais pesadas por cima de muralhas. Aparece em manuscritos ilustrados e em descrições de cercos medievais.',
      'A sling tied to the end of a staff, the fustibalus, throws heavier stones over walls. It appears in illuminated manuscripts and in descriptions of medieval sieges.',
    ),
    fonte: tr('Vegécio, Epitoma III.14 (fustibalus); manuscritos medievais ilustrados.', 'Vegetius, Epitoma III.14 (fustibalus); medieval illuminated manuscripts.'),
    incerto: true,
  },
  {
    id: 'cusco',
    ano: 1536,
    data: '1536',
    regiao: 'americas',
    usos: ['guerra', 'pastoreio'],
    titulo: tr("A warak'a e o cerco de Cusco", "The warak'a and the siege of Cusco"),
    texto: tr(
      "Nos Andes, a funda trançada (warak'a, em quéchua) era arma de guerra e ferramenta de pastor. No cerco de Cusco, em 1536, o exército de Manco Inca lançou pedras em brasa com fundas e incendiou os telhados de palha da cidade ocupada pelos espanhóis.",
      "In the Andes, the braided sling (warak'a, in Quechua) was a weapon of war and a herder's tool. At the siege of Cusco in 1536, Manco Inca's army threw red-hot stones with slings and set fire to the thatched roofs of the Spanish-held city.",
    ),
    fonte: tr('Pizarro, P. Relación del descubrimiento y conquista de los reinos del Perú, 1571; Hemming, J. The Conquest of the Incas, 1970.', 'Pizarro, P. Relación del descubrimiento y conquista de los reinos del Perú, 1571; Hemming, J. The Conquest of the Incas, 1970.'),
  },
  {
    id: 'pacifico',
    ano: 1700,
    data: tr('séc. XVIII e antes', '18th c. and earlier'),
    regiao: 'asia-pacifico',
    usos: ['guerra', 'caca'],
    titulo: tr('Ilhas do Pacífico', 'Pacific islands'),
    texto: tr(
      'No Havaí, na Nova Caledônia e em outras ilhas, fundas de fibra vegetal e pedras moldadas em forma de fuso eram armas de guerra. Exemplares estão em coleções de museus etnográficos.',
      'In Hawaii, New Caledonia and other islands, plant-fiber slings and spindle-shaped stones were weapons of war. Examples are held in ethnographic museum collections.',
    ),
    fonte: tr('Coleções do Bishop Museum (Honolulu) e do Musée du quai Branly (Paris).', 'Collections of the Bishop Museum (Honolulu) and the Musée du quai Branly (Paris).'),
  },
  {
    id: 'tibete',
    ano: 1950,
    data: tr('séc. XX até hoje', '20th c. to today'),
    regiao: 'asia-pacifico',
    usos: ['pastoreio'],
    titulo: tr('A funda dos pastores do Tibete', 'The sling of Tibetan herders'),
    texto: tr(
      'Pastores de iaques do planalto tibetano ainda usam fundas trançadas de lã ou pelo de iaque (urdo) para guiar o rebanho: a pedra cai perto do animal e o faz mudar de direção.',
      'Yak herders on the Tibetan plateau still use slings braided from wool or yak hair (urdo) to steer the herd: the stone lands near the animal and makes it turn.',
    ),
    fonte: tr('Registros etnográficos do pastoreio tibetano.', 'Ethnographic records of Tibetan herding.'),
    incerto: true,
  },
  {
    id: 'hoje',
    ano: 2000,
    data: tr('hoje', 'today'),
    regiao: 'mediterraneo',
    usos: ['esporte', 'protesto'],
    titulo: tr('Esporte, tradição e protesto', 'Sport, tradition and protest'),
    texto: tr(
      'Nas Baleares, o tiro de funda (tir de fona) é esporte organizado, com federação e competições de precisão. A funda também reapareceu em protestos de rua, como na Primeira Intifada (1987). Continua capaz de ferir gravemente e de matar.',
      'In the Balearic Islands, sling shooting (tir de fona) is an organized sport, with a federation and accuracy competitions. The sling has also reappeared in street protests, such as the First Intifada (1987). It can still cause serious injury and death.',
    ),
    fonte: tr('Federació de Tir de Fona de les Illes Balears.', 'Federació de Tir de Fona de les Illes Balears.'),
  },
]
