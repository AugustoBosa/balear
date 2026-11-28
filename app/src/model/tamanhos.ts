import { tr } from '../i18n'

export type TamanhoId = 'curta' | 'media' | 'longa'

// Diodoro Sículo (Biblioteca Histórica, V.18) conta que os fundeiros baleares levavam 3 fundas:
// uma na cabeça, uma na cintura e uma na mão, para distâncias diferentes. A fonte não dá medidas.
// ponytail: fatores são estimativas de reconstruções modernas; calibrar aqui se o usuário medir as suas.
export const TAMANHOS: { id: TamanhoId; fator: number; nome: string; uso: string }[] = [
  { id: 'curta', fator: 0.75, nome: tr('Curta', 'Short'), uso: tr('perto, mais precisão', 'close range, more accuracy') },
  { id: 'media', fator: 1, nome: tr('Média', 'Medium'), uso: tr('uso geral', 'all-round') },
  { id: 'longa', fator: 1.3, nome: tr('Longa', 'Long'), uso: tr('distância, mais força', 'long range, more power') },
]

export const tamanhoPorId = (id: TamanhoId) => TAMANHOS.find((t) => t.id === id)!
