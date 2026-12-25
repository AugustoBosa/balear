import { tr } from '../i18n'
import { Painel, T } from './fig'

export function Ajuste() {
  return (
    <>
      <div className="two">
        <div className="panel">
          <h3>{tr('Comprimento', 'Length')}</h3>
          <p>
            {tr(
              'Segure o laço e o nó juntos no meio do peito e estique o outro braço reto para o lado. A bolsa deve chegar na ponta dos dedos. Passou da mão: desfaça o nó final e refaça mais acima. Não chegou: use assim até pegar o jeito.',
              'Hold the loop and the knot together at the center of your chest and stretch the other arm straight out to the side. The pouch should reach your fingertips. Past the hand: undo the final knot and retie it higher. Short of it: use it as is until you get the hang of it.',
            )}
          </p>
          <Painel vb="0 0 360 280" rotulo={tr('Como medir o comprimento', 'How to check the length')} legenda={tr('Laço e nó no meio do peito, outro braço esticado. A bolsa chega na ponta dos dedos.', 'Loop and knot at the center of the chest, other arm stretched out. The pouch reaches the fingertips.')}>
            <circle cx={110} cy={40} r={18} fill="none" stroke="var(--ink)" strokeWidth={3} />
            <path d="M110 58V170M110 170L80 260M110 170L140 260M110 76H300M110 76L92 100L110 110" stroke="var(--ink)" strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M112 108C170 112 240 100 286 80" stroke="var(--rami)" strokeWidth={5} fill="none" />
            <ellipse cx={300} cy={80} rx={12} ry={9} fill="var(--muted)" stroke="var(--rami)" strokeWidth={3} />
            <T x={114} y={132} a="start" s={14}>{tr('laço + nó no peito', 'loop + knot at chest')}</T>
            <T x={286} y={40} cor="var(--mark)" s={15}>{tr('bolsa na ponta', 'pouch at the')}</T>
            <T x={286} y={59} cor="var(--mark)" s={15}>{tr('dos dedos', 'fingertips')}</T>
          </Painel>
        </div>
        <div className="panel">
          <h3>{tr('Bolsa e cordas', 'Pouch and cords')}</h3>
          <ul className="tight">
            <li>{tr('As 2 cordas devem ficar do mesmo tamanho até a bolsa, exceto os 8 cm extras da soltura.', 'Both cords should match up to the pouch, except for the 8 extra cm of the release cord.')}</li>
            <li>{tr('Estique a funda com 2 kg por 1 noite. A trança assenta e para de girar.', 'Stretch the sling with 2 kg overnight. The braid settles and stops twisting.')}</li>
            <li>{tr('Primeiros arremessos: bolinha de meia ou de tênis.', 'First throws: a sock ball or a tennis ball.')}</li>
          </ul>
          <Painel vb="0 0 200 280" max={200} rotulo={tr('Funda pendurada com peso', 'Sling hanging with a weight')} legenda={tr('Pendure pela dobra com 2 kg na bolsa (garrafa de água) por 1 noite.', 'Hang it by the fold with 2 kg in the pouch (a water bottle) overnight.')}>
            <path d="M60 14h80" stroke="var(--muted)" strokeWidth={6} strokeLinecap="round" />
            <path d="M100 14v14" stroke="var(--muted)" strokeWidth={4} />
            <path d="M96 30C80 90 84 150 92 200M104 30C120 90 116 150 108 200" stroke="var(--rami)" strokeWidth={5} fill="none" />
            <rect x={70} y={200} width={60} height={44} rx={6} fill="var(--rami-d)" />
            <T x={100} y={228} cor="#fff" s={15}>2 kg</T>
            <T x={100} y={268} cor="var(--mark)" s={14}>{tr('1 noite', 'overnight')}</T>
          </Painel>
        </div>
      </div>
      <div className="danger" style={{ marginTop: 16 }}>
        <b>{tr('Segurança.', 'Safety.')}</b>{' '}
        {tr(
          'Uma funda lança pedra com força para ferir gravemente. Use em área aberta, com nada nem ninguém em um arco de 180° à sua frente e 10 m atrás. Comece com bolinhas macias. Nunca mire em pessoas, animais, janelas ou carros. Confira as regras do lugar onde vai praticar.',
          'A sling throws stones hard enough to cause serious injury. Use it in an open area, with nothing and no one in a 180° arc in front of you and 10 m behind. Start with soft balls. Never aim at people, animals, windows or cars. Check the rules where you practice.',
        )}
      </div>
    </>
  )
}
