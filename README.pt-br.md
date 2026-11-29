# Sling: guia e calculadora de funda balear trançada
[![en](https://img.shields.io/badge/lang-en-red.svg)](README.md) [![pt-br](https://img.shields.io/badge/lang-pt--br-green.svg)](README.pt-br.md)

**Use online:** https://augustobosa.github.io/sling/

Site gratuito e de código aberto que ensina a trançar uma **funda** (estilo balear, bolsa fendida) passo a passo. Em português e inglês. Você escolhe a corda e o tamanho da funda, digita sua altura e recebe:

- lista de corte: quantos barbantes, de que tamanho e quanto do rolo vai usar;
- a funda desenhada em escala, com todas as medidas;
- tranças animadas (3 fios, redonda de 4 e de 8, chata de 4 para a bolsa), tocando sozinhas ou passo a passo;
- passos ilustrados: laço do dedo, alma para engrossar a corda, bolsa fendida, afinamento e ponta de chicote;
- checklist que fica salva no navegador.

**Cordas:** rami (Tex 990), nylon torcido, linho/cânhamo, barbante de algodão nº 6 e nº 8, juta, lã, paracord 550 ou corda personalizada (diâmetro e metros do rolo). Os diâmetros são médias de mercado: meça a sua.

**Tamanhos:** curta, média e longa. Diodoro Sículo conta que os fundeiros baleares levavam três fundas para distâncias diferentes; a fonte não dá medidas, então os fatores (braço × 0,75 / 1,0 / 1,3) são estimativas e ficam em `app/src/model/tamanhos.ts` para calibrar.

Tudo roda no navegador. Sem conta, sem servidor; altura, escolhas, checklist, idioma e tema ficam no `localStorage`.

> **Segurança:** uma funda lança pedra com força para ferir gravemente. Treine em área aberta, comece com bolinhas macias e nunca mire em pessoas, animais ou bens.

## Rodar

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm test         # cálculo de corte, motor das tranças, salvamento, i18n
npm run build    # gera app/dist (site estático)
```

## Traduções

Mesmo esquema do [rodante](https://github.com/AugustoBosa/rodante): português e inglês ficam no código como `tr('pt', 'en')`; os outros idiomas vão em `app/src/locales/<código>.ts`, indexados pela frase em inglês, e caem no inglês se faltar.

```bash
npm run i18n:faltando          # o que falta em cada catálogo
node scripts/i18n-chaves.mjs --json > frases.json   # todas as frases, insumo para um idioma novo
```

Para somar um idioma: um arquivo em `src/locales/`, um import e uma linha em `IDIOMAS`/`CATALOGOS` (`src/i18n.ts`) e a bandeira em `src/ui/SeletorIdioma.tsx`. O teste `src/i18n.test.ts` falha enquanto o catálogo estiver incompleto.

## Publicação

O GitHub Pages serve a branch `gh-pages`, gerada por `.github/workflows/deploy.yml` a cada push na `main`.

## Licença

MIT.
