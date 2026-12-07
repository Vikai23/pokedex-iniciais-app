# ADO 2 · Tema, wireframes, fluxo e componentes

## Tema

**Pokédex dos Iniciais**: um app para registrar os Pokémon do meu time (os que já capturei e os que ainda quero capturar), com o nível e o jogo de cada um, e consultar uma Pokédex com os iniciais das gerações 1 a 5, os mapas, os líderes de ginásio e a Elite dos 4.

Em uma frase: um app para anotar o meu time de Pokémon em cada jogo e consultar os iniciais de cada geração, tudo salvo no próprio celular.

## Modelo do dado

Cada Pokémon do time é um objeto assim (campos em inglês e em camelCase):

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

| Campo | Tipo | Exemplo | Regra |
| :-- | :-- | :-- | :-- |
| `id` | texto | `"1765113600001"` | criado com `Date.now()` quando o Pokémon é salvo |
| `nickname` | texto | `"Chama"` | obrigatório, de 2 a 20 letras |
| `speciesId` | número | `4` | obrigatório: o número de um dos 45 Pokémon da Pokédex do app |
| `level` | número | `36` | inteiro de 1 a 100 |
| `game` | texto | `"FireRed"` | obrigatório, de 2 a 40 letras |
| `status` | texto | `"caught"` | `"caught"` (Capturado) ou `"wanted"` (Quero capturar) |
| `shiny` | booleano | `false` | se é a versão de cor rara |

## Wireframes

Os wireframes de todas as telas estão em [`wireframes/`](wireframes):

| Tela | Wireframe |
| :-- | :-- |
| Meu time (lista) | [01-home.png](wireframes/01-home.png) |
| Detalhes | [02-member-details.png](wireframes/02-member-details.png) |
| Formulário | [03-member-form.png](wireframes/03-member-form.png) |
| Pokédex (gerações) | [04-generations.png](wireframes/04-generations.png) |
| Uma geração | [05-generation.png](wireframes/05-generation.png) |
| Ficha da Pokédex | [06-pokemon.png](wireframes/06-pokemon.png) |
| Painel do treinador | [07-trainer-map.png](wireframes/07-trainer-map.png) |

## Fluxo de navegação

![Fluxo de navegação](navigation-flow.png)

- **Home → MemberDetails** levando o `memberId` do Pokémon tocado.
- **Home → MemberForm** sem parâmetro: o formulário abre vazio para criar.
- **MemberDetails → MemberForm** levando o `memberId`: o formulário abre preenchido para editar.
- **MemberDetails → Pokemon** levando o `pokemonId` da espécie.
- **Home → Generations** pelo botão "Pokédex" do header.
- **Generations → Generation** levando o `generationId`.
- **Generation → Pokemon** levando o `pokemonId` do inicial.
- **Generation → TrainerMap** levando a lista de treinadores, a posição do tocado, o mapa e os jogos dos times.
- Depois de salvar ou excluir, o app volta com `popTo` para a tela que já estava aberta, levando a mensagem de sucesso (`feedback`).

## Componentes reutilizáveis

Todos ficam em `src/components/`, recebem os dados e as funções por props e usam `StyleSheet`.

| Componente | Props | Onde aparece |
| :-- | :-- | :-- |
| `Screen` | `children`, `edges` | todas as telas (fundo e área segura) |
| `PrimaryButton` | `label`, `onPress`, `icon`, `variant`, `disabled` | Home, MemberDetails e MemberForm |
| `TypeBadge` | `type` | MemberDetails, Generation, Pokemon, TrainerMap e `TrainerRow` |
| `FilterChip` | `label`, `active`, `onPress` | Home (filtro), MemberForm (status) e `SpeciesPicker` (geração) |
| `MemberCard` | `member`, `onPress` | Home (cada item da lista) |
| `StatusLabel` | `status` | `MemberCard` e MemberDetails |
| `FormField` | `label`, `error`, `children` e as props do `TextInput` | MemberForm |
| `SpeciesPicker` | `selectedId`, `onSelect` | MemberForm |
| `EmptyState` | `image`, `title`, `message` | Home e MemberDetails |
| `InfoBox` | `label`, `value` | MemberDetails e Pokemon |
| `SectionCard` | `title`, `children` | MemberDetails, Generation e Pokemon |
| `AlertBanner` | `type`, `message`, `onClose` | Home, MemberDetails e MemberForm |
| `Loading` | (nenhuma) | Home, MemberDetails e MemberForm |
| `TrainerRow` | `trainer`, `subtitle`, `onPress` | Generation (líderes e Elite dos 4) |

## Telas

| Tela | Arquivo | O que faz |
| :-- | :-- | :-- |
| Meu time | `HomeScreen.js` | lista do time com busca, filtro e o botão de adicionar |
| Detalhes | `MemberDetailsScreen.js` | todos os campos de um Pokémon, com editar e excluir |
| Formulário | `MemberFormScreen.js` | cria e edita (abre preenchido quando recebe o `memberId`) |
| Pokédex | `GenerationsScreen.js` | as 5 gerações (tela livre) |
| Geração | `GenerationScreen.js` | iniciais, onde conseguir, mapa, líderes e Elite dos 4 |
| Ficha | `PokemonScreen.js` | ficha da Pokédex com shiny, grito e evoluções |
| Painel | `TrainerMapScreen.js` | o treinador com a cidade no mapa, o time e a insígnia |
