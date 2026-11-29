import { tr } from '../i18n'
import type { IdMecanica } from '../model/mecanicas'

// Textos das mecânicas. Técnicas atuais vêm da prática dos fundeiros, sem fonte acadêmica: está dito.
// O que é reconstrução histórica, e não descrição documentada, leva `incerto`.
export type Epoca = 'atual' | 'tradicional' | 'historica'
export type Nivel = 1 | 2 | 3

export type TextoMecanica = {
  nome: string
  epoca: Epoca
  nivel: Nivel
  plano: string
  voltas: string
  resumo: string
  /** um passo por quadro: preparação, giro, soltura, acompanhamento */
  passos: [string, string, string, string]
  erros: string[]
  fonte: string
  incerto?: string
}

export const EPOCAS: Record<Epoca, string> = {
  atual: tr('atual', 'modern'),
  tradicional: tr('tradicional', 'traditional'),
  historica: tr('histórica', 'historical'),
}

export const NIVEIS: Record<Nivel, string> = {
  1: tr('iniciante', 'beginner'),
  2: tr('intermediário', 'intermediate'),
  3: tr('avançado', 'advanced'),
}

export const FASES = [tr('preparação', 'set-up'), tr('giro', 'spin'), tr('soltura', 'release'), tr('acompanhamento', 'follow-through')]

const COMUNIDADE = tr(
  'Prática da comunidade de fundeiros (fóruns e clubes de slinging). Sem fonte acadêmica.',
  'Practice of the modern slinging community (forums and clubs). No academic source.',
)

export const TEXTOS: Record<IdMecanica, TextoMecanica> = {
  underhand: {
    nome: tr('Por baixo', 'Underhand'),
    epoca: 'atual',
    nivel: 1,
    plano: tr('vertical, ao lado do corpo', 'vertical, beside the body'),
    voltas: tr('1 a 3', '1 to 3'),
    resumo: tr(
      'A funda gira ao lado do corpo, passando por baixo e subindo à frente. É a mais fácil de aprender e a mais segura para começar: o giro é curto e a pedra sai baixa.',
      'The sling spins beside the body, passing low and rising in front. It is the easiest to learn and the safest to start with: the spin is short and the stone leaves low.',
    ),
    passos: [
      tr('Laço no dedo médio, nó entre polegar e indicador. Pé contrário à frente, ombro de arremesso para trás. A bolsa pende parada.', 'Loop on the middle finger, knot between thumb and index finger. Opposite foot forward, throwing shoulder back. The pouch hangs still.'),
      tr('Gire com o pulso e o antebraço, a bolsa passando por baixo e subindo à frente. Duas voltas acelerando, cordas sempre esticadas.', 'Spin with wrist and forearm, the pouch passing low and rising in front. Two accelerating turns, cords always taut.'),
      tr('Na última subida, quando a bolsa passa à frente do quadril, abra o polegar e solte o nó. A pedra sai na tangente.', 'On the last rise, as the pouch passes in front of the hip, open your thumb and let go of the knot. The stone leaves along the tangent.'),
      tr('Deixe o braço seguir na direção do alvo e a funda girar até parar. Não puxe de volta.', 'Let the arm follow toward the target and the sling spin out. Do not yank it back.'),
    ],
    erros: [
      tr('Soltar cedo: a pedra vai para o chão. Tarde: vai para o alto.', 'Releasing early sends the stone into the ground; late sends it high.'),
      tr('Girar com o ombro inteiro: perde controle. O giro vem do pulso.', 'Spinning with the whole shoulder loses control. The spin comes from the wrist.'),
    ],
    fonte: COMUNIDADE,
  },
  overhand: {
    nome: tr('Por cima', 'Overhand'),
    epoca: 'atual',
    nivel: 2,
    plano: tr('vertical, passando por cima do ombro', 'vertical, over the shoulder'),
    voltas: tr('1 a 2', '1 to 2'),
    resumo: tr(
      'A bolsa sobe por trás, passa por cima do ombro e o braço lança como quem arremessa uma bola. Dá mais alcance que o por baixo, com o corpo todo no golpe.',
      'The pouch rises behind, passes over the shoulder and the arm throws like a ball throw. It gives more range than underhand, with the whole body in the stroke.',
    ),
    passos: [
      tr('Mesma pega. Bolsa pendurada ao lado, peso na perna de trás.', 'Same grip. Pouch hanging at the side, weight on the back leg.'),
      tr('Erga o braço; a bolsa desce à frente e sobe por trás das costas, girando sempre para trás por baixo e para a frente por cima.', 'Raise the arm; the pouch drops in front and rises behind your back, always turning backward at the bottom and forward at the top.'),
      tr('Com a bolsa atrás e acima do ombro, desça o braço para a frente transferindo o peso para a perna da frente, e solte o nó quando a mão passar a cabeça.', 'With the pouch behind and above the shoulder, drive the arm forward, shift weight onto the front leg, and release the knot as the hand passes your head.'),
      tr('O braço termina embaixo, cruzando o corpo, como no fim de um arremesso de beisebol.', 'The arm finishes low, across the body, like the end of a baseball pitch.'),
    ],
    erros: [
      tr('Bolsa frouxa por cima: a pedra cai da bolsa. Mantenha a velocidade constante.', 'A slack pouch at the top drops the stone. Keep the speed steady.'),
      tr('Soltar com a mão atrás da cabeça: a pedra vai para cima e para trás.', 'Releasing with the hand behind the head sends the stone up and backward.'),
    ],
    fonte: COMUNIDADE,
  },
  oito: {
    nome: tr('Figura 8', 'Figure 8'),
    epoca: 'atual',
    nivel: 2,
    plano: tr('vertical, alternando os lados do corpo', 'vertical, alternating sides of the body'),
    voltas: tr('2 ou mais', '2 or more'),
    resumo: tr(
      'A funda faz um oito: uma volta de cada lado do corpo, cruzando à frente. Dá ritmo e velocidade antes do arremesso, que sai no lado do braço forte como no por baixo.',
      'The sling draws a figure eight: one loop on each side of the body, crossing in front. It builds rhythm and speed before the throw, which leaves on the strong side like underhand.',
    ),
    passos: [
      tr('Mão à frente do peito, cotovelo dobrado, bolsa pendurada.', 'Hand in front of the chest, elbow bent, pouch hanging.'),
      tr('Faça uma volta do lado forte e cruze o pulso para fazer a próxima do outro lado. As duas voltas descem à frente.', 'Make one loop on the strong side and cross your wrist to make the next on the other side. Both loops come down in front.'),
      tr('Volte para o lado forte e solte na subida, à frente do quadril, como no por baixo.', 'Come back to the strong side and release on the rise, in front of the hip, as in underhand.'),
      tr('Acompanhe o alvo com o braço; deixe a funda parar sozinha.', 'Follow the target with the arm; let the sling stop on its own.'),
    ],
    erros: [
      tr('Cruzar o pulso devagar: a bolsa perde tensão no cruzamento.', 'Crossing the wrist too slowly: the pouch loses tension at the crossing.'),
      tr('Soltar do lado fraco: a pedra sai cruzada para o lado errado.', 'Releasing on the weak side sends the stone across to the wrong side.'),
    ],
    fonte: COMUNIDADE,
  },
  lateral: {
    nome: tr('Lateral', 'Sidearm'),
    epoca: 'atual',
    nivel: 2,
    plano: tr('quase horizontal, ao lado do corpo', 'nearly horizontal, beside the body'),
    voltas: tr('1 a 3', '1 to 3'),
    resumo: tr(
      'A funda gira quase deitada ao lado do corpo, na altura da cintura ao ombro. A pedra sai baixa e tensa, boa para alvos em linha reta a curta distância.',
      'The sling spins nearly flat beside the body, between waist and shoulder height. The stone leaves low and flat, good for straight-line targets at short range.',
    ),
    passos: [
      tr('De lado para o alvo, braço afastado do corpo, cotovelo um pouco dobrado.', 'Side-on to the target, arm away from the body, elbow slightly bent.'),
      tr('Gire a bolsa num círculo deitado: por trás, pela direita (lado do braço) e pela frente.', 'Spin the pouch in a flat circle: behind, along the throwing-arm side and in front.'),
      tr('Solte quando a bolsa passar ao seu lado vindo para a frente, apontada ao alvo.', 'Release as the pouch passes beside you coming forward, pointed at the target.'),
      tr('O tronco gira para o alvo e o braço termina à frente.', 'The torso turns to the target and the arm ends in front.'),
    ],
    erros: [
      tr('Círculo inclinado demais: a altura da pedra varia a cada tiro.', 'A circle tilted too much: the stone height changes every shot.'),
      tr('Ninguém ao lado: o erro aqui vai para os lados, não para cima.', 'No one beside you: errors here go sideways, not up.'),
    ],
    fonte: COMUNIDADE,
  },
  helicoptero: {
    nome: tr('Sobre a cabeça', 'Overhead (helicopter)'),
    epoca: 'tradicional',
    nivel: 1,
    plano: tr('horizontal, acima da cabeça', 'horizontal, above the head'),
    voltas: tr('várias', 'several'),
    resumo: tr(
      'A funda gira deitada acima da cabeça, como um rotor. É fácil de manter girando e de soltar com força, mas a direção é a menos precisa: um instante de atraso muda o ângulo.',
      'The sling spins flat above the head, like a rotor. It is easy to keep spinning and to release with power, but direction is the least precise: a moment of delay changes the angle.',
    ),
    passos: [
      tr('Braço erguido, mão um pouco acima e à frente da cabeça.', 'Arm raised, hand a little above and in front of the head.'),
      tr('Gire a bolsa num círculo horizontal sobre a cabeça, várias voltas, ganhando velocidade.', 'Spin the pouch in a flat circle over your head, several turns, building speed.'),
      tr('Solte quando a bolsa passar pelo lado do braço indo para a frente.', 'Release as the pouch passes the throwing-arm side going forward.'),
      tr('Abaixe o braço devagar enquanto a funda perde velocidade.', 'Lower the arm slowly as the sling loses speed.'),
    ],
    erros: [
      tr('Cabeça dentro do círculo: abaixe-a ou suba a mão. Bolsa no rosto machuca.', 'Head inside the circle: lower it or raise the hand. A pouch to the face hurts.'),
      tr('Soltar "quando parece certo": conte as voltas e solte sempre no mesmo ponto.', 'Releasing "when it feels right": count turns and release at the same point every time.'),
    ],
    fonte: COMUNIDADE,
    incerto: tr(
      'Usado no pastoreio, inclusive nos Andes; a forma exata do gesto em cada povo não está documentada.',
      'Used in herding, including in the Andes; the exact motion used by each people is not documented.',
    ),
  },
  balear: {
    nome: tr('Uma volta só', 'Single turn'),
    epoca: 'historica',
    nivel: 3,
    plano: tr('vertical, por cima do ombro', 'vertical, over the shoulder'),
    voltas: '1',
    resumo: tr(
      'Uma única volta e o braço inteiro lança. Vegécio recomendava aos fundeiros romanos girar a funda uma só vez em torno da cabeça: mais rápido e mais fácil de mirar em formação.',
      'One single turn and the whole arm throws. Vegetius advised Roman slingers to whirl the sling only once around the head: faster, and easier to aim in formation.',
    ),
    passos: [
      tr('Bolsa pendurada um pouco atrás, braço baixo, peso na perna de trás.', 'Pouch hanging slightly behind, arm low, weight on the back leg.'),
      tr('Erga o braço levando a bolsa numa só volta por trás e por cima.', 'Raise the arm, carrying the pouch in one single turn behind and over.'),
      tr('Sem parar, avance o pé da frente e lance: solte quando a mão passar a cabeça.', 'Without stopping, step with the front foot and throw: release as the hand passes your head.'),
      tr('O braço desce cruzando o corpo; pronto para a próxima pedra.', 'The arm comes down across the body; ready for the next stone.'),
    ],
    erros: [
      tr('Volta lenta demais: sem velocidade a bolsa cai e a pedra escapa.', 'Too slow a turn: without speed the pouch sags and the stone slips out.'),
      tr('Parar no alto antes de lançar: o golpe é um movimento só.', 'Pausing at the top before throwing: the stroke is one single motion.'),
    ],
    fonte: tr('Vegécio, Epitoma rei militaris, livro I, cap. 16 (séc. IV–V).', 'Vegetius, Epitoma rei militaris, book I, ch. 16 (4th–5th c.).'),
    incerto: tr(
      'Vegécio descreve a regra de uma volta, não o gesto inteiro. A animação é uma reconstrução.',
      'Vegetius states the one-turn rule, not the full motion. The animation is a reconstruction.',
    ),
  },
}

export const TREINO = [
  tr('Treine primeiro só o giro, sem pedra, até a funda girar redonda e sem tranco.', 'First practice the spin alone, without a stone, until the sling turns round and smooth.'),
  tr('Use bolinhas macias (meia enrolada, bola de tênis) e mire num alvo grande, um lençol ou uma parede de feno, a 10 m.', 'Use soft balls (a rolled sock, a tennis ball) and aim at a big target, a sheet or a hay wall, at 10 m.'),
  tr('Anote onde a bolinha cai: para baixo = soltou cedo; para cima = soltou tarde. Corrija só a soltura.', 'Note where the ball lands: low = released early; high = released late. Correct only the release.'),
  tr('Quando 7 de 10 acertarem o alvo, passe para 20 m. Só depois troque por pedras lisas, de 30 a 60 g.', 'When 7 out of 10 hit the target, move to 20 m. Only then switch to smooth stones of 30 to 60 g.'),
  tr('Sessões curtas, 20 a 30 arremessos. Cansado, a soltura piora e o erro vai para os lados.', 'Short sessions, 20 to 30 throws. When tired, the release gets worse and misses go sideways.'),
]
