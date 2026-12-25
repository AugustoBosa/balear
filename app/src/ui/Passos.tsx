import { CORES } from '../braid/engine'
import type { ReactNode } from 'react'
import { num, tr } from '../i18n'
import { ALMA_CM, type Calculo } from '../model/calc'
import { materialPorId } from '../model/materiais'
import type { Estado } from '../store'
import { Alma, Corda, Cota, Painel, Reta, T, Tesoura } from './fig'
import { CorteTransversal, Escada, FioMarcado } from './Figuras'
import { TrancaComAlma } from './Trancas'

const M = ({ children }: { children: ReactNode }) => <b className="m">{children}</b>

export type Etapa = { id: string; titulo: string; tempo?: string; conteudo: ReactNode }
const Sub = ({ children }: { children: ReactNode }) => <h3 style={{ fontSize: 22, marginTop: 18 }}>{children}</h3>

const nomeTranca = (n: number) => (n === 3 ? tr('de 3 fios', '3-strand') : n === 4 ? tr('redonda de 4 fios', '4-strand round') : tr('redonda de 8 fios', '8-strand round'))

/** Etapas de fabricação, uma por tela do guia. A ordem é a da montagem. */
export function passos(e: Estado, c: Calculo): Etapa[] {
  const tipo = nomeTranca(e.tranca)
  const mat = materialPorId(e.materialId)
  return [
      { id: 'cortar', titulo: tr('Cortar e marcar os fios', 'Cut and mark the strings'), tempo: tr('≈ 15 min', '≈ 15 min'), conteudo: (
          <>
        <p>
          {tr('Corte', 'Cut')} <M>{tr('{n} pedaços de {L} cm', '{n} pieces of {L} cm', { n: c.pontas, L: c.L })}</M>.{' '}
          {tr('Alinhe todos por uma ponta e amarre um nó simples provisório a 8 cm dessa ponta. Esses 8 cm são o "rabo" que vai virar alma do laço.', 'Line them all up at one end and tie a temporary overhand knot 8 cm from that end. Those 8 cm are the "tail" that becomes the loop core.')}
        </p>
        <ul className="tight">
          <li>{tr('Junte os barbantes de cada fio: {p} barbante(s) lado a lado = 1 fio. Não torça.', 'Group the strings of each strand: {p} string(s) side by side = 1 strand. Do not twist.', { p: e.camadas })}</li>
          <li>{tr('Marque com caneta: 8 cm (fim do rabo), 18 cm (fim do laço) e o começo da bolsa em {b} cm de trança pronta.', 'Mark with a pen: 8 cm (end of tail), 18 cm (end of loop) and the pouch start at {b} cm of finished braid.', { b: c.marcaBolsa })}</li>
          <li>{tr('Molhe levemente as mãos: a fibra fica menos áspera e a trança aperta melhor.', 'Dampen your hands slightly: the fiber is less rough and the braid tightens better.')}</li>
        </ul>
        <Painel vb="0 0 400 90" rotulo={tr('Barbantes lado a lado, sem torcer', 'Strings side by side, not twisted')} legenda={tr('1 fio da trança = barbantes juntos, retos, sem torcer.', '1 braid strand = strings together, straight, not twisted.')}>
          <path d="M20 30H200M20 38H200" stroke="var(--rami)" strokeWidth={4} strokeLinecap="round" />
          <T x={110} y={64} cor="var(--ok)" s={15}>{tr('certo: lado a lado', 'right: side by side')}</T>
          <path d="M230 34C250 22 260 46 280 34S310 22 330 34S360 46 380 34" stroke="var(--rami)" strokeWidth={4} fill="none" />
          <path d="M230 46C250 34 260 58 280 46S310 34 330 46S360 58 380 46" stroke="var(--rami-d)" strokeWidth={4} fill="none" />
          <path d="M290 20L340 60M340 20L290 60" stroke="var(--warn)" strokeWidth={3} />
          <T x={305} y={82} cor="var(--warn)" s={15}>{tr('errado: torcido', 'wrong: twisted')}</T>
        </Painel>
        <figure className="fig">
          <FioMarcado c={c} />
          <figcaption>{tr('Um fio esticado, com as marcações. O resto do comprimento é consumido pela trança.', 'One strand laid out, with the marks. The rest of the length is used up by the braid.')}</figcaption>
        </figure>
        </>
        ) },

      { id: 'laco', titulo: tr('Laço do dedo', 'Finger loop'), tempo: tr('≈ 20 min', '≈ 20 min'), conteudo: (
          <>
        <p>{tr('Logo depois do nó provisório, separe as pontas em 3 grupos e faça 10 cm de trança de 3 fios chata. Depois:', 'Right after the temporary knot, split the ends into 3 groups and make 10 cm of flat 3-strand braid. Then:')}</p>
        <ol className="tight">
          <li>{tr('Desfaça o nó provisório.', 'Undo the temporary knot.')}</li>
          <li>{tr('Dobre os 10 cm trançados ao meio. Forma um laço de 5 cm. Teste no dedo médio: deve passar fácil, sem folga.', 'Fold the 10 braided cm in half. It makes a 5 cm loop. Test it on your middle finger: it should slip on easily, without slack.')}</li>
          <li>{tr('Os rabos de 8 cm ficam deitados junto aos fios principais.', 'The 8 cm tails lie along the main strands.')}</li>
          <li>{tr('Enrole o pedaço de 60 cm bem apertado por 2 cm logo abaixo do laço (amarração). Passe a ponta por baixo das voltas e puxe.', 'Wrap the 60 cm piece tightly for 2 cm just below the loop (whipping). Tuck the end under the turns and pull.')}</li>
        </ol>
        <div className="tres">
          <Painel vb="5 0 285 180" rotulo={tr('A · trança 10 cm', 'A · braid 10 cm')}>
          <T x={10} y={26} s={18} a="start">{tr('A · trança 10 cm', 'A · braid 10 cm')}</T>
          <path d="M20 110 H60" stroke="var(--rami-d)" strokeWidth={4} strokeDasharray="2 4" />
          <Corda d="M60 110 H220" w={12} />
          <path d="M220 104 H280 M220 110 H280 M220 116 H280" stroke="var(--rami)" strokeWidth={3} />
          <Cota x1={60} x2={220} y={150} s={18}>10 cm</Cota>
          </Painel>
          <Painel vb="315 0 255 180" rotulo={tr('B · dobra ao meio', 'B · fold in half')}>
          <T x={320} y={26} s={18} a="start">{tr('B · dobra ao meio', 'B · fold in half')}</T>
          <Corda d="M430 92 H360 a18 18 0 0 0 0 36 H430" w={12} />
          <path d="M430 104 H560 M430 110 H560 M430 116 H560" stroke="var(--rami)" strokeWidth={3} />
          <path d="M430 92 H500 M430 128 H490" stroke="var(--rami-d)" strokeWidth={3} strokeDasharray="2 4" />
          <T x={562} y={158} s={18} a="end">{tr('rabos juntos', 'tails along')}</T>
          </Painel>
          <Painel vb="605 0 285 180" rotulo={tr('C · amarração 2 cm', 'C · whip 2 cm')}>
          <T x={610} y={26} s={18} a="start">{tr('C · amarração 2 cm', 'C · whip 2 cm')}</T>
          <Corda d="M720 92 H650 a18 18 0 0 0 0 36 H720" w={12} />
          <rect x={720} y={88} width={44} height={44} rx={6} fill="var(--rami-d)" />
          <path d="M724 88 V132 M732 88 V132 M740 88 V132 M748 88 V132 M756 88 V132" stroke="var(--rami)" strokeWidth={3} />
          <Corda d="M764 110 H880" w={12} />
          <Cota x1={720} x2={764} y={152} s={18}>2 cm</Cota>
          </Painel>
        </div>
        <p className="legend">{tr('Os rabos ficam dentro da trança principal nos primeiros 6 cm e depois são cortados rente. É o mesmo truque da alma.', 'The tails stay inside the main braid for the first 6 cm and are then cut flush. Same trick as the core.')}</p>
        </>
        ) },

      { id: 'retencao', titulo: tr('Corda de retenção', 'Retention cord'), tempo: tr('≈ 45 a 70 min', '≈ 45 to 70 min'), conteudo: (
          <>
        <p>
          {tr('Comece a trança {t} logo abaixo da amarração. Os rabos do laço ficam no centro da trança. Depois de 6 cm, corte os rabos rente onde saem. Continue até', 'Start the {t} braid just below the whipping. The loop tails stay in the center of the braid. After 6 cm, cut the tails flush where they come out. Continue until', { t: tipo })}{' '}
          <M>{c.ret} cm</M> {tr('medidos a partir da base do laço, sem contar o laço.', 'measured from the base of the loop, not counting the loop.')}
        </p>
        <ul className="tight">
          <li>{tr('Tensão constante: puxe cada fio com a mesma força. Ponto frouxo vira ponto fraco.', 'Even tension: pull each strand with the same force. A loose spot becomes a weak spot.')}</li>
          <li>{tr('Prenda o laço num prego ou na maçaneta. As duas mãos ficam livres.', 'Hook the loop on a nail or a door handle. Both hands stay free.')}</li>
          <li>{tr('A cada 10 cm, meça e aperte a trança com os dedos, de cima para baixo.', 'Every 10 cm, measure and squeeze the braid with your fingers, top to bottom.')}</li>
        </ul>
        <Painel vb="50 0 500 304" rotulo={tr('Montagem para trançar', 'Braiding setup')} legenda={tr('Laço preso no prego, fios divididos entre as mãos. Puxe todos com a mesma força a cada cruzamento.', 'Loop on the nail, strands split between the hands. Pull them all with the same force at every crossing.')}>
          <circle cx={300} cy={18} r={7} fill="var(--muted)" />
          <T x={316} y={24} a="start" s={16}>{tr('prego ou maçaneta', 'nail or door handle')}</T>
          <ellipse cx={300} cy={40} rx={9} ry={20} fill="none" stroke="var(--rami)" strokeWidth={6} />
          <Reta x1={62} x2={190} y={300} w={18} v />
          {([[222, CORES[0]], [246, CORES[1]], [354, CORES[2]], [378, CORES[3]]] as const).map(([x, cor]) => (
            <path key={x} d={`M300 192L${x} 252`} stroke={cor} strokeWidth={5} strokeLinecap="round" />
          ))}
          <ellipse cx={234} cy={262} rx={34} ry={16} fill="var(--line)" />
          <ellipse cx={366} cy={262} rx={34} ry={16} fill="var(--line)" />
          <T x={222} y={296} s={17}>{tr('mão esquerda', 'left hand')}</T>
          <T x={378} y={296} s={17}>{tr('mão direita', 'right hand')}</T>
          <T x={132} y={232} cor="var(--ok)" s={17}>{tr('mesma força ↙', 'same force ↙')}</T>
          <T x={468} y={232} cor="var(--ok)" s={17}>{tr('↘ mesma força', '↘ same force')}</T>
          <path d="M340 70V190" stroke="var(--mark)" strokeWidth={2} />
          {[110, 150, 190].map((y, i) => (
            <g key={y}>
              <path d={`M340 ${y}h10`} stroke="var(--mark)" strokeWidth={2} />
              <T x={356} y={y + 5} a="start" cor="var(--mark)" s={17}>{(i + 1) * 10} cm</T>
            </g>
          ))}
          <T x={60} y={112} s={17} a="start">{tr('a cada 10 cm:', 'every 10 cm:')}</T>
          <T x={60} y={134} s={17} a="start">{tr('meça e aperte', 'measure, squeeze')}</T>
          <path d="M222 118H285" stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="3 3" />
        </Painel>
        </>
        ) },

      ...(e.almas > 0 ? [{ id: 'alma', titulo: tr('Engrossar com alma (antes da bolsa)', 'Thicken with a core (before the pouch)'), tempo: tr('≈ 15 min', '≈ 15 min'), conteudo: (
          <>
          <p>
            {tr('A alma é um pedaço de barbante escondido no centro da trança. Os fios giram em volta dela e a corda fica mais grossa e pesada perto da bolsa. Use {n} alma(s) de {cm} cm: a espessura sobe de {a} para {b} mm.', 'The core is a piece of string hidden in the center of the braid. The strands wrap around it and the cord gets thicker and heavier near the pouch. Use {n} core(s) of {cm} cm: thickness goes from {a} to {b} mm.', { n: e.almas, cm: ALMA_CM, a: num(c.mm, 1), b: num(c.mmAlma, 1) })}
          </p>
          <Sub>{tr('1 · Preparar a alma', '1 · Prepare the core')}</Sub>
          <div className="two">
            <Painel vb="0 0 240 160" rotulo={tr('Cortar', 'Cut')} legenda={<><b>{tr('A · Cortar.', 'A · Cut.')}</b> {tr('Um pedaço de 22 cm do mesmo barbante para cada alma.', 'One 22 cm piece of the same string per core.')}</>}>
              <Alma d="M20 70H220" cheia />
              <Cota x1={20} x2={220} y={100}>22 cm</Cota>
              <Tesoura x={20} y={40} />
              <Tesoura x={220} y={40} />
            </Painel>
            <Painel vb="0 0 240 160" rotulo={tr('Afinar as pontas', 'Taper the ends')} legenda={<><b>{tr('B · Afinar as pontas.', 'B · Taper the ends.')}</b> {tr('Desfie 2 cm em cada ponta com a agulha e corte metade das fibras. A ponta fina não faz calombo.', 'Fray 2 cm at each end with a needle and cut half the fibers. A thin end leaves no lump.')}</>}>
              <Alma d="M60 70H180" cheia />
              {[-6, -3, 0, 3, 6].map((k) => (
                <path key={k} d={`M60 70L22 ${70 + k}M180 70L218 ${70 + k}`} stroke="var(--alma)" strokeWidth={1.2} />
              ))}
              <Cota x1={22} x2={60} y={100}>2 cm</Cota>
              <Cota x1={180} x2={218} y={100}>2 cm</Cota>
            </Painel>
          </div>
          <Sub>{tr('2 · Colocar, 15 cm antes da bolsa', '2 · Insert it 15 cm before the pouch')}</Sub>
          <div className="two">
            <Painel vb="0 0 240 160" rotulo={tr('Colocar a alma', 'Insert the core')} legenda={<><b>{tr('C · Colocar.', 'C · Insert.')}</b> {tr('A alma fica no meio, entre as duas mãos. 1 cm dela encosta na trança já feita.', 'The core sits in the middle, between both hands. 1 cm of it rests against the finished braid.')}</>}>
              <Reta x1={24} x2={70} y={120} w={24} v />
              {([[70, CORES[0]], [92, CORES[1]], [148, CORES[4]], [170, CORES[3]]] as const).map(([x, cor]) => (
                <path key={x} d={`M120 70L${x} 140`} stroke={cor} strokeWidth={5} strokeLinecap="round" />
              ))}
              <Alma d="M120 52V150" cheia />
              <path d="M134 52H160" stroke="var(--mark)" strokeWidth={1.5} />
              <T x={164} y={50} a="start" cor="var(--mark)" s={13}>1 cm</T>
              <T x={150} y={68} a="start" cor="var(--mark)">{tr('para trás', 'backward')}</T>
              <T x={81} y={157}>{tr('mão E', 'L hand')}</T>
              <T x={159} y={157}>{tr('mão D', 'R hand')}</T>
            </Painel>
            <Painel vb="0 0 240 160" rotulo={tr('Travar a alma', 'Lock the core')} legenda={<><b>{tr('D · Travar.', 'D · Lock.')}</b> {tr('3 cruzamentos bem apertados por cima. Depois corte rente o 1 cm que ficou para trás.', '3 tight crossings over it. Then cut flush the 1 cm left behind.')}</>}>
              <Reta x1={24} x2={120} y={120} w={30} v />
              <Alma d="M120 40V150" />
              <path d="M150 70V120" stroke="var(--mark)" strokeWidth={2} />
              <T x={158} y={98} a="start" cor="var(--mark)" s={13}>{tr('3 cruzam.', '3 cross.')}</T>
              <Tesoura x={100} y={30} />
              <T x={139} y={30} a="start" s={11.5} cor="var(--warn)">{tr('corte rente', 'cut flush')}</T>
            </Painel>
          </div>
          <div className="two">
            <TrancaComAlma />
            <figure className="fig">
              <CorteTransversal pontas={c.pontas} />
              <figcaption>{tr('Visto de frente: os fios giram, a alma (amarela) fica parada no centro.', 'Seen end-on: the strands turn, the core (yellow) stays still in the center.')}</figcaption>
            </figure>
          </div>
          <Sub>{tr('3 · Mais de uma alma', '3 · More than one core')}</Sub>
          <Painel vb="0 0 240 140" rotulo={tr('Almas escalonadas', 'Staggered cores')} legenda={<><b>{tr('E · Escalonar.', 'E · Stagger.')}</b> {tr('A 2ª alma entra 3 cm depois da 1ª. A corda engrossa em degraus pequenos.', 'The 2nd core goes in 3 cm after the 1st. The cord thickens in small steps.')}</>}>
            <Reta x1={10} x2={80} y={80} w={14} />
            <Reta x1={80} x2={150} y={80} w={19} />
            <Reta x1={150} x2={232} y={80} w={24} />
            <Alma d="M80 77H232" />
            <Alma d="M150 84H232" />
            <Cota x1={80} x2={150} y={112}>3 cm</Cota>
            <T x={45} y={52}>{tr('0 almas', '0 cores')}</T>
            <T x={115} y={52}>{tr('1 alma', '1 core')}</T>
            <T x={190} y={52}>{tr('2 almas', '2 cores')}</T>
          </Painel>
          <div className="tip">{tr('Na bolsa a alma não entra: corte todas rente onde a bolsa começa. Depois da bolsa elas voltam (passo da soltura).', 'The core does not go into the pouch: cut them all flush where the pouch starts. They come back after the pouch (release cord step).')}</div>
          </>
        ) }] : []),
      

      { id: 'bolsa', titulo: tr('Bolsa fendida', 'Split pouch'), tempo: tr('≈ 30 min', '≈ 30 min'), conteudo: (
          <>
        <p>
          {tr('A bolsa é a trança aberta em 2 tiras de 12 cm. A pedra fica no vão entre elas.', 'The pouch is the braid opened into 2 bands of 12 cm. The stone sits in the gap between them.')}{' '}
          {c.tira ? (
            c.tira.fios === 2 ? (
              tr('Cada tira: 2 fios torcidos juntos (fio grosso não trança chato).', 'Each band: 2 strands twisted together (thick cord does not braid flat).')
            ) : (
              <>
                {tr('Cada tira: trança chata de {f} fios', 'Each band: flat {f}-strand braid', { f: c.tira.fios })}
                {c.tira.porFio > 1 && tr(', com {n} pontas juntas em cada fio', ', with {n} ends together in each strand', { n: c.tira.porFio })}.
              </>
            )
          ) : (
            <span className="warn">{tr('Ajuste os barbantes por fio na calculadora para a bolsa dividir certo.', 'Adjust the strings per strand in the calculator so the pouch splits evenly.')}</span>
          )}
        </p>
        <ol className="tight">
          {e.almas > 0 && <li>{tr('Corte a alma rente onde a bolsa começa.', 'Cut the core flush where the pouch starts.')}</li>}
          {c.tira && <li>{tr('Divida as pontas em 2 metades iguais: {n} pontas em cada tira.', 'Split the ends into 2 equal halves: {n} ends per band.', { n: c.pontas / 2 })}</li>}
          <li>{tr('Trance a tira de cima 12 cm. Prenda com um prendedor.', 'Braid the top band 12 cm. Hold it with a clip.')}</li>
          <li>{tr('Trance a tira de baixo 12 cm, com o mesmo número de cruzamentos da primeira (conte!).', 'Braid the bottom band 12 cm, with the same number of crossings as the first (count!).')}</li>
          <li>{tr('Junte as 2 tiras e volte à trança {t}. Os 3 primeiros cruzamentos bem apertados fecham a bolsa.', 'Join the 2 bands and go back to the {t} braid. The first 3 tight crossings close the pouch.', { t: tipo })}</li>
        </ol>
        <Painel vb="80 0 540 246" rotulo={tr('Bolsa fendida aberta com uma pedra', 'Split pouch opened with a stone')} legenda={tr('Pedra para começar: 3 a 4 cm, lisa, 40 a 80 g. A bolsa abraça a pedra sem deixar escorregar para o lado.', 'Starter stone: 3 to 4 cm, smooth, 40 to 80 g. The pouch cradles it without letting it slip sideways.')}>
          <Corda d="M92 110 H170" w={16} />
          <Corda d="M170 110 C230 30 470 30 530 110" w={11} />
          <Corda d="M170 110 C230 190 470 190 530 110" w={11} />
          <Corda d="M530 110 H608" w={16} />
          <ellipse cx={350} cy={110} rx={46} ry={34} fill="var(--muted)" opacity={0.85} />
          <Cota x1={170} x2={530} y={206} s={20}>{tr('12 cm por tira', '12 cm per band')}</Cota>
          <T x={350} y={26} s={20}>{tr('tira de cima', 'top band')}</T>
          <T x={88} y={82} a="start" s={20}>{tr('retenção', 'retention')}</T>
          <T x={612} y={82} a="end" s={20}>{tr('soltura', 'release')}</T>
        </Painel>
        </>
        ) },

      { id: 'soltura', titulo: tr('Corda de soltura', 'Release cord'), tempo: tr('≈ 45 a 70 min', '≈ 45 to 70 min'), conteudo: (
          <>
        <p>
          {tr('Trance até', 'Braid until')} <M>{c.rel} cm</M>{' '}
          {tr('depois da bolsa. Ela é 8 cm mais longa que a retenção, porque o nó fica preso entre o polegar e o indicador, mais à frente que o laço.', 'after the pouch. It is 8 cm longer than the retention cord, because the knot is held between thumb and index finger, further out than the loop.')}
        </p>
        {e.almas > 0 && (
          <p>{tr('Logo depois da bolsa, coloque de novo {n} alma(s), igual antes. Tire uma a cada 5 cm, a partir de 10 cm depois da bolsa.', 'Right after the pouch, put {n} core(s) back in, as before. Remove one every 5 cm, starting 10 cm after the pouch.', { n: e.almas })}</p>
        )}
        <Painel vb="10 0 580 172" rotulo={tr('Comprimento das duas cordas', 'Length of both cords')} legenda={tr('As duas cordas saem da bolsa. A soltura passa 8 cm da retenção.', 'Both cords leave the pouch. The release cord is 8 cm longer than the retention cord.')}>
          <ellipse cx={40} cy={80} rx={22} ry={40} fill="none" stroke="var(--rami)" strokeWidth={6} />
          <Reta x1={62} x2={524} y={50} w={10} />
          <Reta x1={62} x2={572} y={110} w={10} />
          <T x={70} y={30} a="start" s={22}>{tr('retenção (vai até o laço)', 'retention (to the loop)')}</T>
          <T x={70} y={146} a="start" s={22}>{tr('soltura (vai até o nó)', 'release (to the knot)')}</T>
          <rect x={524} y={96} width={48} height={28} fill="none" stroke="var(--mark)" strokeWidth={2} strokeDasharray="4 3" />
          <T x={548} y={160} cor="var(--mark)" s={21}>+8 cm</T>
        </Painel>
        {e.almas > 0 && (
          <div className="two">
            <Painel vb="0 0 240 160" rotulo={tr('Marcar a saída da alma', 'Mark where the core leaves')} legenda={<><b>{tr('A · Marcar.', 'A · Mark.')}</b> {tr('A 1ª alma sai 10 cm depois da bolsa.', 'The 1st core leaves 10 cm after the pouch.')}</>}>
              <path d="M10 80C10 40 50 40 50 80" stroke="var(--rami)" strokeWidth={5} fill="none" />
              <Reta x1={50} x2={230} y={80} w={24} />
              <Alma d="M50 80H230" />
              <path d="M110 50V110" stroke="var(--warn)" strokeWidth={2} />
              <Cota x1={50} x2={110} y={125}>10 cm</Cota>
              <T x={30} y={30}>{tr('bolsa', 'pouch')}</T>
            </Painel>
            <Painel vb="0 0 240 160" rotulo={tr('Puxar a alma', 'Pull the core')} legenda={<><b>{tr('B · Puxar.', 'B · Pull.')}</b> {tr('Abra os fios com a agulha e puxe a alma 1 cm para fora.', 'Open the strands with a needle and pull the core out 1 cm.')}</>}>
              <Reta x1={10} x2={230} y={80} w={24} />
              <Alma d="M10 80H100" />
              <path d="M100 80C104 40 120 40 122 64" stroke="var(--alma)" strokeWidth={4} fill="none" />
              <T x={132} y={40} a="start" cor="var(--ok)" s={13}>{tr('↖ puxe 1 cm', '↖ pull 1 cm')}</T>
            </Painel>
            <Painel vb="0 0 240 160" rotulo={tr('Cortar a alma', 'Cut the core')} legenda={<><b>{tr('C · Cortar.', 'C · Cut.')}</b> {tr('Corte rente e continue trançando: a ponta volta para dentro. Próxima alma: 5 cm depois.', 'Cut flush and keep braiding: the end slips back inside. Next core: 5 cm later.')}</>}>
              <Reta x1={10} x2={110} y={80} w={24} />
              <Reta x1={110} x2={230} y={80} w={18} />
              <Alma d="M10 80H108" />
              <Tesoura x={110} y={36} />
              <T x={126} y={36} a="start" cor="var(--warn)" s={13}>{tr('corte rente', 'cut flush')}</T>
            </Painel>
          </div>
        )}
        </>
        ) },

      { id: 'afinar', titulo: tr('Afinamento para o chicote', 'Taper for the cracker'), tempo: tr('≈ 20 min', '≈ 20 min'), conteudo: (
          <>
        <p>{tr('Nos últimos 25 cm da soltura, tire barbantes um a um. A corda afina devagar e a energia corre para a ponta. É o que faz a funda estalar.', 'Over the last 25 cm of the release cord, remove strings one by one. The cord thins gradually and the energy runs to the tip. That is what makes the sling crack.')}</p>
        <p>
          {c.retiradas
            ? tr('Você tem {a} pontas e termina com {b}. São {r} retiradas, uma a cada {p} cm.', 'You have {a} ends and finish with {b}. That is {r} removals, one every {p} cm.', { a: c.pontas, b: c.pontasFinal, r: c.retiradas, p: num(c.passoRetirada, 1) })
            : tr('Com 1 barbante por fio não há o que tirar. Nos últimos 25 cm aperte mais a trança: ela fica mais fina e firme.', 'With 1 string per strand there is nothing to remove. Over the last 25 cm braid tighter: it gets thinner and firmer.')}
          {e.tranca === 8 && e.camadas === 1 && ' ' + tr('Na trança de 8 com 1 barbante: no começo dos 25 cm, junte os fios em pares e siga como redonda de 4; depois tire 1 barbante de cada par.', 'With an 8-strand braid of 1 string: at the start of the 25 cm, pair up the strands and continue as a 4-strand round; then remove 1 string from each pair.')}
        </p>
        <figure className="fig">
          <Escada c={c} />
          <figcaption>{tr('Cada degrau é um barbante a menos. Alterne o lado: um da esquerda, o próximo da direita.', 'Each step is one string fewer. Alternate sides: one from the left, the next from the right.')}</figcaption>
        </figure>
        <Painel vb="10 0 580 172" rotulo={tr('Animação: como tirar um barbante', 'Animation: how to remove a string')} legenda={tr('Animação: o barbante amarelo deixa de ser trançado, entra para o centro, anda 2 cruzamentos escondido e é cortado rente.', 'Animation: the yellow string stops being braided, goes into the center, runs hidden for 2 crossings and is cut flush.')}>
          <Reta x1={20} x2={300} y={90} w={30} />
          <Reta x1={300} x2={580} y={90} w={24} />
          <path className="draw" pathLength={1} d="M20 78H250" stroke="var(--alma)" strokeWidth={7} fill="none" />
          <path className="draw d2" pathLength={1} d="M250 80C270 80 280 92 320 92" stroke="var(--alma)" strokeWidth={7} fill="none" opacity={0.55} />
          <g className="pop">
            <Tesoura x={322} y={36} />
            <T x={340} y={36} a="start" cor="var(--warn)" s={21}>{tr('corte rente', 'cut flush')}</T>
          </g>
          <Cota x1={250} x2={320} y={135} s={21}>{tr('2 cruzamentos', '2 crossings')}</Cota>
          <T x={130} y={50} cor="var(--mark)" s={21}>{tr('1 barbante sai', '1 string leaves')}</T>
          <T x={485} y={134} s={21}>{tr('1 ponta a menos', '1 end fewer')}</T>
        </Painel>
        <div className="tip">{tr('Para tirar um barbante: na hora de cruzar, separe 1 barbante do fio, deixe ele para dentro da trança, faça mais 2 cruzamentos e corte rente. A ponta fica escondida.', 'To remove a string: as you cross, separate 1 string from the strand, leave it inside the braid, make 2 more crossings and cut flush. The end stays hidden.')}</div>
        </>
        ) },

      { id: 'ponta', titulo: tr('Nó final e ponta de chicote', 'Final knot and cracker'), tempo: tr('≈ 15 min', '≈ 15 min'), conteudo: (
          <>
        <ol className="tight">
          <li>{tr('Na marca de {n} cm, dê um nó simples duplo (passe a ponta 2 vezes pela volta) com todas as pontas. Aperte com alicate.', 'At the {n} cm mark, tie a double overhand knot (pass the end through the turn twice) with all ends. Tighten with pliers.', { n: c.rel })}</li>
          <li>{tr('Com as pontas que sobram, faça uma trança de 3 fios fina de 5 cm. Se forem 4 pontas, junte 2 numa só.', 'With the remaining ends, make a thin 3-strand braid of 5 cm. If there are 4 ends, join 2 into one.')}</li>
          <li>{tr('Dê um nó simples pequeno no fim desses 5 cm.', 'Tie a small overhand knot at the end of those 5 cm.')}</li>
          <li>{tr('Deixe 5 cm soltos depois dele. Desfie com uma agulha ou pente fino até virar um pincel macio.', 'Leave 5 cm loose after it. Fray with a needle or fine comb until it becomes a soft tuft.')}</li>
          <li>{tr('Apare para ficar com 4 cm de pincel. Total da ponta: 10 cm.', 'Trim to a 4 cm tuft. Total cracker: 10 cm.')}</li>
        </ol>
        {mat && mat.ponta !== 'boa' && <div className="tip">{tr('Esta corda não desfia bem. Faça só a ponta com um pedaço de nylon ou rami amarrado depois do nó.', 'This cord does not fray well. Make just the cracker from a piece of nylon or ramie tied on after the knot.')}</div>}
        <Painel vb="120 20 540 200" rotulo={tr('Animação da ponta de chicote estalando', 'Animation of the cracker snapping')} legenda={tr('Na hora de soltar, a ponta leve chicoteia mais rápido que o som e estala. Ponta grossa ou longa demais não estala.', 'On release, the light tip whips faster than sound and cracks. A tip that is too thick or too long will not crack.')}>
          <Corda d="M130 110 H260" w={10} />
          <circle cx={270} cy={110} r={13} fill="var(--rami-d)" />
          <g className="whipg">
            <path stroke="var(--rami)" strokeWidth={4} fill="none" d="M283 110 C350 110 400 110 450 110" />
            <path d="M450 110 l40 -10 M450 110 l44 0 M450 110 l40 10 M450 110 l34 -18 M450 110 l34 18" stroke="var(--rami)" strokeWidth={2} opacity={0.9} />
          </g>
          <path className="spark" d="M520 120 l30 -16 M524 140 l34 4 M518 158 l26 22" stroke="var(--mark)" strokeWidth={3} />
          <T x={128} y={84} a="start" s={20}>{tr('fim da soltura', 'end of release cord')}</T>
          <T x={270} y={152} s={20}>{tr('nó duplo', 'double knot')}</T>
          <T x={390} y={208} cor="var(--mark)" s={20}>{tr('5 cm trança fina + 5 cm pincel', '5 cm thin braid + 5 cm tuft')}</T>
          <T x={652} y={96} a="end" cor="var(--mark)" s={24}>{tr('CRAC!', 'CRACK!')}</T>
        </Painel>
        </>
        ) },
  ]
}
