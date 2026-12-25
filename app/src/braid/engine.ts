import { tr } from '../i18n'

// Motor das tranças: cada passo leva um fio de ponta por "pontos de passagem" (x em casas, camada
// f = por cima / b = por trás) e o insere na casa do último ponto. Desenho = linhas empilhadas.
export type TipoTranca = '3' | '4' | '8' | 'f4'
export type Lado = 'R' | 'L'
type Ponto = [x: number, camada: 'f' | 'b']
type Passo = { de: number; pontos: Ponto[] }

export const FIOS: Record<TipoTranca, number> = { '3': 3, '4': 4, '8': 8, f4: 4 }
export const LADO_INICIAL: Record<TipoTranca, Lado> = { '3': 'R', '4': 'R', '8': 'R', f4: 'L' }

export function passo(tipo: TipoTranca, lado: Lado): Passo {
  const n = FIOS[tipo]
  if (tipo === '3') return lado === 'R' ? { de: 2, pontos: [[1, 'f']] } : { de: 0, pontos: [[1, 'f']] }
  if (tipo === 'f4') return lado === 'L' ? { de: 0, pontos: [[1, 'f']] } : { de: 3, pontos: [[1.6, 'b'], [1, 'f']] }
  // redonda: por trás até o meio do outro grupo, volta por cima de metade do grupo
  const k = n / 2
  return lado === 'R'
    ? { de: n - 1, pontos: [[k / 2 - 0.5, 'b'], [k, 'f']] }
    : { de: 0, pontos: [[n - 1 - (k / 2 - 0.5), 'b'], [k - 1, 'f']] }
}

export function aplicar(ordem: number[], p: Passo): number[] {
  const ativo = ordem[p.de]
  const nova = ordem.filter((id) => id !== ativo)
  nova.splice(p.pontos[p.pontos.length - 1][0], 0, ativo)
  return nova
}

// o modo daltônico troca as cores em index.css, mantendo os nomes
export const CORES = ['#E4572E', '#2F80ED', '#F2C230', '#8D6E4A', '#2BB673', '#C04FD8', '#FF9F1C', '#7FD6E6'].map((c, i) => `var(--fio${i}, ${c})`)
export const nomeCor = (i: number) =>
  [
    tr('vermelho', 'red'),
    tr('azul', 'blue'),
    tr('amarelo', 'yellow'),
    tr('marrom', 'brown'),
    tr('verde', 'green'),
    tr('roxo', 'purple'),
    tr('laranja', 'orange'),
    tr('ciano', 'cyan'),
  ][i]

export type Segmento = { d: string; cor: string; camada: 'b' | 'm' | 'f' }
export type Linha = { ativo: number; lado: Lado; y0: number; y1: number; segs: Segmento[] }

export const TOPO = 30
export const ALTURA_LINHA = 46
export const casaX = (i: number, n: number) => 110 + (i - (n - 1) / 2) * (n > 4 ? 22 : 34)
const curva = (x0: number, y0: number, x1: number, y1: number) => {
  const ym = (y0 + y1) / 2
  return `M${x0} ${y0}C${x0} ${ym} ${x1} ${ym} ${x1} ${y1}`
}

/** As primeiras `quantas` linhas da trança, a partir dos fios em ordem 0..n-1. */
export function gerar(tipo: TipoTranca, quantas: number, cores: (id: number) => string = (id) => CORES[id]): Linha[] {
  const n = FIOS[tipo]
  let ordem = [...Array(n).keys()]
  let lado = LADO_INICIAL[tipo]
  const linhas: Linha[] = []
  for (let r = 0; r < quantas; r++) {
    const p = passo(tipo, lado)
    const ativo = ordem[p.de]
    const nova = aplicar(ordem, p)
    const y0 = TOPO + r * ALTURA_LINHA
    const y1 = y0 + ALTURA_LINHA
    const segs: Segmento[] = []
    let px = casaX(p.de, n)
    let py = y0
    p.pontos.forEach(([x, camada], i) => {
      const ny = y0 + (ALTURA_LINHA * (i + 1)) / p.pontos.length
      const nx = casaX(x, n)
      segs.push({ d: curva(px, py, nx, ny), cor: cores(ativo), camada })
      px = nx
      py = ny
    })
    ordem.forEach((id, i) => {
      if (id !== ativo) segs.push({ d: curva(casaX(i, n), y0, casaX(nova.indexOf(id), n), y1), cor: cores(id), camada: 'm' })
    })
    linhas.push({ ativo, lado, y0, y1, segs })
    ordem = nova
    lado = lado === 'R' ? 'L' : 'R'
  }
  return linhas
}

export function titulo(tipo: TipoTranca) {
  return {
    '3': tr('Trança de 3 fios (chata)', '3-strand braid (flat)'),
    '4': tr('Redonda de 4 fios', '4-strand round braid'),
    '8': tr('Redonda de 8 fios', '8-strand round braid'),
    f4: tr('Chata de 4 fios (tiras da bolsa)', '4-strand flat braid (pouch bands)'),
  }[tipo]
}

export function intro(tipo: TipoTranca) {
  return {
    '3': tr('A trança de cabelo. Rápida, fica chata. Boa para o laço do dedo e para quem está começando.', 'The hair braid. Quick and flat. Good for the finger loop and for beginners.'),
    '4': tr('Segure 2 fios em cada mão. A corda sai redonda e firme. É a trança padrão de funda.', 'Hold 2 strands in each hand. The cord comes out round and firm. The standard sling braid.'),
    '8': tr('Mesma ideia da de 4, com 4 fios em cada mão. Corda mais grossa e bonita. Exige atenção na contagem.', 'Same idea as the 4-strand, with 4 strands in each hand. Thicker, nicer cord. Count carefully.'),
    f4: tr('Usada nas tiras da bolsa quando cada tira tem 4 pontas. Fica larga e plana, boa para abraçar a pedra.', 'Used for the pouch bands when each band has 4 ends. Wide and flat, good for cradling the stone.'),
  }[tipo]
}

/** O movimento de um passo, em uma frase. `fio` já vem com o nome da cor. */
export function explicar(tipo: TipoTranca, lado: Lado, fio: string): string {
  const v = { fio }
  if (tipo === '3')
    return lado === 'R'
      ? tr('Fio {fio} (ponta direita) passa por cima do fio do meio e vira o novo meio.', 'The {fio} strand (right end) goes over the middle strand and becomes the new middle.', v)
      : tr('Fio {fio} (ponta esquerda) passa por cima do fio do meio e vira o novo meio.', 'The {fio} strand (left end) goes over the middle strand and becomes the new middle.', v)
  if (tipo === 'f4')
    return lado === 'L'
      ? tr('Fio {fio} (ponta esquerda) passa por cima do vizinho.', 'The {fio} strand (left end) goes over its neighbor.', v)
      : tr('Fio {fio} (ponta direita) passa por baixo do vizinho e por cima do seguinte.', 'The {fio} strand (right end) goes under its neighbor and over the next one.', v)
  if (tipo === '4')
    return lado === 'R'
      ? tr('Fio {fio} (ponta direita) passa por trás de 2 fios, aparece no meio do grupo esquerdo e volta por cima de 1. Vira o fio de dentro da mão direita.', 'The {fio} strand (right end) goes behind 2 strands, comes out in the middle of the left group and back over 1. It becomes the inner strand of the right hand.', v)
      : tr('Fio {fio} (ponta esquerda) passa por trás de 2 fios, aparece no meio do grupo direito e volta por cima de 1. Vira o fio de dentro da mão esquerda.', 'The {fio} strand (left end) goes behind 2 strands, comes out in the middle of the right group and back over 1. It becomes the inner strand of the left hand.', v)
  return lado === 'R'
    ? tr('Fio {fio} (ponta direita) passa por trás de 5 fios, aparece entre o 2º e o 3º da mão esquerda e volta por cima de 2. Vira o fio de dentro da mão direita.', 'The {fio} strand (right end) goes behind 5 strands, comes out between the 2nd and 3rd of the left hand and back over 2. It becomes the inner strand of the right hand.', v)
    : tr('Fio {fio} (ponta esquerda) passa por trás de 5 fios, aparece entre o 2º e o 3º da mão direita e volta por cima de 2. Vira o fio de dentro da mão esquerda.', 'The {fio} strand (left end) goes behind 5 strands, comes out between the 2nd and 3rd of the right hand and back over 2. It becomes the inner strand of the left hand.', v)
}

/** Regra curta da trança, para legenda. */
export function regra(tipo: TipoTranca) {
  return {
    '3': tr('Ponta direita por cima do meio. Depois ponta esquerda por cima do meio.', 'Right end over the middle. Then left end over the middle.'),
    '4': tr('2 fios em cada mão. Ponta de fora: por trás de 2, volta por cima de 1. Alterna os lados.', '2 strands per hand. Outer end: behind 2, back over 1. Alternate sides.'),
    '8': tr('4 fios em cada mão. Ponta de fora: por trás de 5, volta por cima de 2. Alterna os lados.', '4 strands per hand. Outer end: behind 5, back over 2. Alternate sides.'),
    f4: tr('Ponta esquerda por cima da vizinha. Ponta direita por baixo de 1 e por cima de 1.', 'Left end over its neighbor. Right end under 1 and over 1.'),
  }[tipo]
}
