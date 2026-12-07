# ADO 3 · Navegação, lista, formulário e análise de UX

## Navegação com parâmetros

As telas ficam num Stack Navigator, em [`src/navigation/AppNavigator.js`](../src/navigation/AppNavigator.js). Os dados passam de uma tela para outra só pelo `route.params`, nunca por variável global.

| Tela | Recebe em `route.params` | Quem abre |
| :-- | :-- | :-- |
| `Home` | `feedback` (opcional, mensagem de sucesso) | primeira tela; volta do formulário e da exclusão |
| `MemberDetails` | `memberId` e `feedback` (opcional) | Home (item da lista) e o formulário depois de editar |
| `MemberForm` | `memberId` (só na edição) | Home (criar) e MemberDetails (editar) |
| `Generations` | (nada) | botão "Pokédex" no header da Home |
| `Generation` | `generationId` | Generations |
| `Pokemon` | `pokemonId` | Generation, MemberDetails e as evoluções da própria ficha |
| `TrainerMap` | `trainers`, `index`, `map`, `teamGames` | Generation (líder ou membro da Elite dos 4 tocado) |

```jsx
// HomeScreen.js
navigation.navigate("MemberDetails", { memberId: item.id });

// MemberDetailsScreen.js
const { memberId } = route.params;
```

Para a lista mostrar o dado atualizado quando a pessoa volta da edição ou da exclusão, a Home lê o time de novo toda vez que ela volta a aparecer:

```jsx
useEffect(() => {
  const unsubscribe = navigation.addListener("focus", loadTeam);
  return unsubscribe;
}, [navigation]);
```

Depois de salvar, o formulário usa `navigation.popTo("Home", { feedback })`: volta para a Home que já estava aberta (sem empilhar outra) levando a mensagem de sucesso.

## Lista com FlatList

A Home mostra o time numa `FlatList`:

- `data` é o time já filtrado pela busca e pelo status;
- `keyExtractor={(item) => item.id}`;
- `renderItem` desenha um `MemberCard` para cada Pokémon;
- `ListEmptyComponent` mostra "Seu time está vazio" (com a imagem do Torchic) quando ainda não tem nada, ou "Nenhum Pokémon encontrado" quando a busca ou o filtro não acham nada.

A busca é um `TextInput` controlado que procura pelo apelido ou pelo nome da espécie, sem diferenciar maiúscula de minúscula. O filtro tem três opções: Todos, Capturados e Quero capturar. Embaixo dos filtros aparece quantos Pokémon estão sendo mostrados.

Também tem `FlatList` na Pokédex (as 5 gerações) e na escolha da espécie do formulário (lista horizontal).

## Formulário com validação

O mesmo formulário ([`MemberFormScreen.js`](../src/screens/MemberFormScreen.js)) cria e edita. Na edição ele recebe o `memberId`, lê o Pokémon salvo e preenche os campos.

- Cada campo tem o próprio `useState` e é controlado (`value` + `onChangeText`).
- Nível usa `keyboardType="number-pad"` e `maxLength={3}`; apelido e jogo têm `maxLength` e `autoCapitalize="words"`.
- As regras ficam em [`src/utils/validate-member.js`](../src/utils/validate-member.js): apelido obrigatório com pelo menos 2 letras, espécie obrigatória, nível inteiro de 1 a 100 e jogo obrigatório com pelo menos 2 letras.
- Se tiver erro, nada é salvo. A mensagem aparece logo embaixo do campo com problema e a borda dele fica vermelha. Quando a pessoa corrige o campo, a mensagem some.
- Ao salvar com sucesso, o app volta para a lista (ou para os detalhes, na edição) e mostra "Chama entrou no seu time!" ou "Alterações salvas.". A mensagem some sozinha depois de 3 segundos.
- Um `KeyboardAvoidingView` com `ScrollView` impede que o teclado cubra os campos e o botão Salvar.

## Análise de UX/UI do próprio app

| Ponto | Como o app trata |
| :-- | :-- |
| Zona do polegar | As ações principais ficam embaixo: "Adicionar Pokémon" na lista, "Editar" e "Excluir" nos detalhes e "Salvar" no fim do formulário. |
| Área de toque | Todo botão tem pelo menos 44 x 44 (`TOUCH_SIZE` em `src/theme/spacing.js`). Ícones pequenos, como o "x" da busca, usam `hitSlop` para aumentar a área sem mudar o desenho. |
| Contraste | Conferido com a fórmula da WCAG: branco no botão vermelho dá 4,9:1, o vermelho claro dos erros no fundo dá 5,6:1, o cinza no painel dá 6,4:1 e o texto principal dá 17:1. O vermelho do começo do projeto dava 4,3:1 com branco e foi escurecido por isso. |
| Leitor de tela | Botões só com ícone têm `accessibilityLabel` (grito, setas, fechar, limpar a busca, Pokédex). Filtros e abas avisam qual está escolhido com `accessibilityState`. |
| Área segura | O app fica dentro do `SafeAreaProvider` e toda tela usa o componente `Screen`, que respeita o notch e a barra de baixo. |
| Prevenção de erro | Validação antes de salvar e confirmação com `Alert` (Cancelar ou Excluir) antes de apagar. |
| Feedback | Mensagem de sucesso depois de salvar e excluir, botão "Salvando..." enquanto grava, e erro de leitura ou gravação do celular mostrado numa faixa vermelha, sem fechar o app. |
| Estados vazios | O time vazio mostra uma imagem e diz o que fazer; a busca sem resultado tem outra mensagem. |
| Consistência | Cores, espaçamentos e tamanho de toque ficam em `src/theme/`, e os mesmos componentes são usados em várias telas. |
| Visual simples | O status do Pokémon aparece como texto colorido, sem etiqueta com ícone, para a lista não ficar poluída. |
