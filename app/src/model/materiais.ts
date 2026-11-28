import { tr } from '../i18n'

export type Material = {
  id: string
  nome: string
  /** diâmetro de 1 barbante, em mm (aproximado: o usuário deve medir o seu) */
  diametroMm: number
  /** tamanho de rolo comum, em m (o usuário pode mudar) */
  roloM: number
  nota: string
  /** quão bem desfia para a ponta de chicote */
  ponta: 'boa' | 'media' | 'ruim'
}

// ponytail: diâmetros são médias de mercado; variam por marca. Por isso a página pede para medir.
export const MATERIAIS: Material[] = [
  {
    id: 'rami',
    nome: tr('Rami Tex 990 (REF 3225)', 'Ramie Tex 990 (REF 3225)'),
    diametroMm: 1.1,
    roloM: 30,
    nota: tr('Fibra longa e forte. Desfia bem na ponta.', 'Long, strong fiber. Frays well at the tip.'),
    ponta: 'boa',
  },
  {
    id: 'nylon',
    nome: tr('Nylon torcido (seine twine)', 'Twisted nylon (seine twine)'),
    diametroMm: 1.5,
    roloM: 100,
    nota: tr('Muito resistente e não apodrece. A melhor ponta de chicote.', 'Very strong and rot-proof. The best cracker tip.'),
    ponta: 'boa',
  },
  {
    id: 'linho',
    nome: tr('Linho ou cânhamo', 'Linen or hemp'),
    diametroMm: 1.5,
    roloM: 50,
    nota: tr('Tradicional, forte e quase não estica.', 'Traditional, strong, barely stretches.'),
    ponta: 'boa',
  },
  {
    id: 'algodao6',
    nome: tr('Barbante de algodão nº 6', 'Cotton twine no. 6'),
    diametroMm: 1.8,
    roloM: 100,
    nota: tr('Macio nas mãos. Estica com o uso: aperte bem a trança.', 'Soft on the hands. Stretches with use: braid tight.'),
    ponta: 'media',
  },
  {
    id: 'algodao8',
    nome: tr('Barbante de algodão nº 8', 'Cotton twine no. 8'),
    diametroMm: 2.2,
    roloM: 100,
    nota: tr('Mais grosso: menos barbantes por fio.', 'Thicker: fewer strings per strand.'),
    ponta: 'media',
  },
  {
    id: 'juta',
    nome: tr('Juta fina', 'Thin jute'),
    diametroMm: 2,
    roloM: 50,
    nota: tr('Barata e áspera. Solta pelos; gasta mais rápido.', 'Cheap and rough. Sheds fibers; wears out faster.'),
    ponta: 'media',
  },
  {
    id: 'la',
    nome: tr('Lã', 'Wool'),
    diametroMm: 2,
    roloM: 50,
    nota: tr('Material tradicional. Menos resistente: troque quando gastar.', 'Traditional material. Less strong: replace when worn.'),
    ponta: 'ruim',
  },
  {
    id: 'paracord',
    nome: 'Paracord 550',
    diametroMm: 4,
    roloM: 30,
    nota: tr(
      'Grosso: use 1 por fio. Sem a alma interna fica achatado, com uns 3 mm. Ponta: desfie só as capas finais.',
      'Thick: use 1 per strand. Without its inner core it is flat, about 3 mm. Tip: fray only the last sheaths.',
    ),
    ponta: 'media',
  },
]

export const PERSONALIZADO = 'personalizado'

export const materialPorId = (id: string) => MATERIAIS.find((m) => m.id === id)
