# Pokédex dos Iniciais

App em React Native com Expo para montar e acompanhar o seu time de Pokémon e consultar uma Pokédex com os iniciais das gerações 1 a 5. Tudo fica salvo no próprio celular: o app não depende de servidor.

## Sobre o projeto

- **Tema:** um "Meu time" de Pokémon. Você cadastra cada Pokémon com apelido, espécie, nível, jogo, status (capturado ou quero capturar) e se é shiny, e pode buscar, filtrar, editar e excluir.
- **Para quem:** para quem joga Pokémon e quer anotar o time de cada jogo num lugar só, sem precisar de internet para isso.
- **Por que esse tema:** é um assunto que eu gosto e que uso de verdade quando jogo. Além do time, o app junta as informações que eu costumo procurar na internet: os iniciais de cada geração com a ficha da Pokédex (com a versão shiny e o grito), o mapa da região, os líderes de ginásio e a Elite dos 4 com os times deles.

## Telas

| Meu time | Detalhes | Formulário (edição) |
| :-: | :-: | :-: |
| <img src="docs/prints/01-home.jpg" width="230"> | <img src="docs/prints/02-member-details.jpg" width="230"> | <img src="docs/prints/03-member-form.jpg" width="230"> |

| Validação do formulário | Pokédex (gerações) | Uma geração |
| :-: | :-: | :-: |
| <img src="docs/prints/04-member-form-errors.jpg" width="230"> | <img src="docs/prints/05-generations.jpg" width="230"> | <img src="docs/prints/06-generation.jpg" width="230"> |

| Ficha da Pokédex | Painel do treinador | Time do treinador |
| :-: | :-: | :-: |
| <img src="docs/prints/07-pokemon.jpg" width="230"> | <img src="docs/prints/08-trainer-map.jpg" width="230"> | <img src="docs/prints/09-trainer-team.jpg" width="230"> |

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) (versão LTS) e o app **Expo Go** no celular (ou um emulador Android).

```bash
npm install
npx expo start
```

Leia o QR Code com o Expo Go (no iPhone, com a câmera). O celular precisa estar no mesmo Wi-Fi do computador. No PowerShell do Windows, se o `npm` for bloqueado, use `npm.cmd` e `npx.cmd`.

## Download do APK

**[Baixar o APK](https://expo.dev/artifacts/eas/ak_6ort7H8J8etyq05TPtB4BzDUaNUR4Xavw_z4HnJ8.apk)**

Para instalar no Android:

1. Abra o link no celular e baixe o arquivo `.apk`.
2. Abra o arquivo baixado. Se o Android pedir, permita que o navegador instale apps desconhecidos.
3. Toque em **Instalar** e depois em **Abrir**.

O app roda sozinho, sem o computador e sem o servidor do Expo. A internet só é usada para carregar as imagens dos Pokémon, os mapas e os gritos.

## Navegação

As telas ficam num Stack Navigator ([`src/navigation/AppNavigator.js`](src/navigation/AppNavigator.js)) e os dados passam de uma para outra pelo `route.params`.

![Fluxo de navegação](docs/navigation-flow.png)

| Tela | Recebe em `route.params` | O que faz |
| :-- | :-- | :-- |
| `Home` | `feedback` (opcional) | lista do time com busca, filtro e o botão de adicionar |
| `MemberDetails` | `memberId`, `feedback` (opcional) | todos os campos de um Pokémon, com editar e excluir |
| `MemberForm` | `memberId` (só na edição) | cria e edita; com `memberId` abre preenchido |
| `Generations` | nada | Pokédex: as 5 gerações |
| `Generation` | `generationId` | iniciais, onde conseguir, mapa, líderes e Elite dos 4 |
| `Pokemon` | `pokemonId` | ficha da Pokédex, com shiny, grito e evoluções |
| `TrainerMap` | `trainers`, `index`, `map`, `teamGames` | painel do treinador com o mapa, o time e a insígnia |

Os wireframes de cada tela estão em [`docs/wireframes/`](docs/wireframes), e o planejamento e a análise de UX estão em [`docs/ado-2.md`](docs/ado-2.md) e [`docs/ado-3.md`](docs/ado-3.md).

## Estrutura de pastas

```
App.js                  começo do app: área segura, navegação e barra de status
app.json                nome, versão, ícone, splash e pacote do Android
eas.json                perfil "preview" que gera o APK
assets/                 ícone, splash e imagens locais (images/torchic.png)
docs/                   wireframes, fluxo de navegação, prints e as ADOs
src/
├── components/         componentes próprios (MemberCard, PrimaryButton, EmptyState, FormField...)
├── data/               dados fixos da Pokédex: gerações, 45 Pokémon, líderes e Elite dos 4
├── navigation/         AppNavigator.js, com todas as rotas
├── screens/            uma tela por arquivo (HomeScreen.js, MemberDetailsScreen.js...)
├── storage/            team-storage.js, o único arquivo que acessa o AsyncStorage
├── theme/              cores (colors.js) e espaçamentos (spacing.js)
└── utils/              validação do formulário, status e formatação de números
```

Os aliases `@components`, `@screens`, `@navigation`, `@storage`, `@theme`, `@utils`, `@data` e `@assets` estão no `jsconfig.json`.

## Persistência

O time é salvo com o **AsyncStorage** (`@react-native-async-storage/async-storage`). Todo acesso a ele fica em [`src/storage/team-storage.js`](src/storage/team-storage.js), e as telas só chamam as funções desse arquivo:

| Função | O que faz |
| :-- | :-- |
| `getTeam()` | lê a lista salva (ou devolve uma lista vazia) |
| `saveTeam(team)` | grava a lista inteira |
| `createMember(data)` | cria um Pokémon com `id` novo |
| `getMemberById(id)` | busca um Pokémon pelo `id` |
| `updateMember(id, data)` | troca os dados de um Pokémon |
| `deleteMember(id)` | tira um Pokémon do time |

A lista inteira fica numa chave só, `@pokedex-app:team`, em formato JSON. Cada Pokémon do time é assim:

```json
{
  "id": "1765113600001",
  "nickname": "Chama",
  "speciesId": 4,
  "level": 36,
  "game": "FireRed",
  "status": "caught",
  "shiny": false
}
```

O `id` é criado com `Date.now()`, o `speciesId` é o número do Pokémon na Pokédex e o `status` é `"caught"` (Capturado) ou `"wanted"` (Quero capturar). Se a leitura ou a gravação der erro, a tela mostra uma faixa vermelha com a mensagem e o app continua aberto. Fechando o app por completo e abrindo de novo, o time continua lá.

Os dados da Pokédex (gerações, os 45 Pokémon com a descrição, líderes, Elite dos 4 e os times deles) não mudam, então vêm dentro do app, em `src/data/`.

## Decisões de interface

- **Tema escuro com o vermelho da Pokédex**, e o fundo dos cartões na cor do tipo do Pokémon.
- **Ações principais perto do polegar:** "Adicionar Pokémon" fica fixo embaixo da lista, "Editar" e "Excluir" embaixo dos detalhes e "Salvar" no fim do formulário. A Pokédex fica num botão do header, para não disputar espaço com a ação principal.
- **Área de toque de pelo menos 44 x 44** em todos os botões. Ícones pequenos usam `hitSlop`.
- **Contraste conferido** com a fórmula da WCAG: todos os textos passam de 4,5:1. O vermelho foi escurecido porque o branco em cima dele dava 4,3:1.
- **Leitor de tela:** botões só com ícone têm `accessibilityLabel`, e filtros e abas avisam qual está escolhido.
- **Área segura** respeitada em todas as telas (notch e barra de baixo).
- **Formulário que ajuda a acertar:** teclado numérico no nível, erro escrito embaixo do campo com problema, erro que some quando a pessoa corrige e o teclado sem cobrir o botão Salvar.
- **Confirmação antes de excluir** e mensagem de sucesso depois de salvar ou excluir.
- **Estados vazios:** o time vazio mostra uma imagem e explica o que fazer; a busca sem resultado tem outra mensagem.
- **Visual sem enfeite:** o status aparece como texto colorido, sem etiqueta com ícone.

A análise completa está em [`docs/ado-3.md`](docs/ado-3.md).

## Tecnologias

Expo SDK 58 (template blank, JavaScript), React Navigation (native-stack), AsyncStorage, `@expo/vector-icons`, `expo-audio` (grito dos Pokémon) e `expo-splash-screen`. Os estilos usam `StyleSheet` e Flexbox.

As imagens dos Pokémon são do PokémonDB, os mapas do Serebii.net, os sprites dos treinadores e os gritos do Pokémon Showdown e as insígnias do PokeAPI. Os textos da Pokédex foram escritos em português para o app.

## Referências

ESCUDELARIO, B.; PINHO, D. **React Native**: desenvolvimento de aplicativos mobile com React. São Paulo: Casa do Código, 2021.

EXPO. **@react-native-async-storage/async-storage**. Disponível em: https://docs.expo.dev/versions/v58.0.0/sdk/async-storage/. Acesso em: 7 dez. 2026.

EXPO. **Build APKs for Android Emulators and devices**. Disponível em: https://docs.expo.dev/build-reference/apk/. Acesso em: 7 dez. 2026.

EXPO. **SplashScreen**. Disponível em: https://docs.expo.dev/versions/v58.0.0/sdk/splash-screen/. Acesso em: 7 dez. 2026.

REACT NATIVE. **FlatList**. Disponível em: https://reactnative.dev/docs/flatlist. Acesso em: 7 dez. 2026.

REACT NAVIGATION. **Passing parameters to routes**. Disponível em: https://reactnavigation.org/docs/params. Acesso em: 7 dez. 2026.

W3C. **Web Content Accessibility Guidelines (WCAG) 2.1**. Disponível em: https://www.w3.org/TR/WCAG21/. Acesso em: 7 dez. 2026.

POKÉMON DATABASE. **Pokémon HOME sprites**. Disponível em: https://pokemondb.net/sprites. Acesso em: 7 dez. 2026.

SEREBII.NET. **Pokéarth**. Disponível em: https://www.serebii.net/pokearth/. Acesso em: 7 dez. 2026.

## Declaração de uso de IA

A preencher.
