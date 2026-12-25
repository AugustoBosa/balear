# Balear: documentação técnica
[![en](https://img.shields.io/badge/lang-en-red.svg)](TECHNICAL.md) [![pt-br](https://img.shields.io/badge/lang-pt--br-green.svg)](TECHNICAL.pt-br.md)

[Voltar ao README](../README.pt-br.md)

**Use online:** https://augustobosa.github.io/balear/

**Situação:** finalizado em 25/12/2026. Melhorias podem vir no futuro.

Site gratuito e de código aberto sobre a **funda**, em 6 idiomas (português, inglês, espanhol, francês, alemão e italiano), com cinco páginas:

- **Início**: a funda como verbete 001 do acervo, com ficha editável (altura, corda, tamanho, trança) e o desenho técnico da *sua* funda em escala.
- **História e povos**: verbetes com fonte do Neolítico até hoje (Egito, Assíria, Rodes, Baleares, Roma, Andes, Pacífico, Tibete), com filtro por região; leituras prováveis vêm marcadas.
- **Física**: velocidade de soltura da sua funda (v = 2πrf), tabela editável de projéteis (pedra, flechas, armas de fogo) com energia, momento e energia por área, gráficos de barras (log/linear), trajetórias com e sem ar e uma corrida de 50 m em câmera lenta. Tudo fica salvo no navegador.
- **Arremesso**: seis mecânicas (por baixo, por cima, figura 8, lateral, sobre a cabeça e a volta única descrita por Vegécio), cada uma em câmera lenta nas vistas de lado, frente, cima e 3D giratório, e em quatro quadros, com passos, erros comuns e roteiro de treino.
- **Guia de montagem**: um passo a passo em 12 etapas (informações básicas, cortes, fabricação, ajuste e teste), cada uma só com o que importa naquela hora e com o "concluído" que alimenta a checklist. Você escolhe a corda e o tamanho da funda, digita sua altura e recebe:

- lista de corte: quantos barbantes, de que tamanho e quanto do rolo vai usar;
- a funda desenhada em escala, com todas as medidas;
- tranças animadas (3 fios, redonda de 4 e de 8, chata de 4 para a bolsa), tocando sozinhas ou passo a passo;
- passos ilustrados: laço do dedo, alma para engrossar a corda, bolsa fendida, afinamento e ponta de chicote;
- checklist que fica salva no navegador.

**Acessibilidade:** um menu ao lado do idioma liga o modo daltônico (cores conferidas para protanopia, deuteranopia e tritanopia), mais contraste e menos movimento; os dois últimos seguem o sistema até você escolher. O site todo funciona pelo teclado.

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

## Design

Direção visual "catálogo de museu" (fundo branco, pranchas cinza, tinta preta, um verde-bronze; Libre Franklin + Spline Sans Mono).

## Licença

MIT.
