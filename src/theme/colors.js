// Cores do app: tema escuro, com o vermelho da Pokédex nos detalhes.
// O contraste foi conferido: texto branco no vermelho e o vermelho claro no fundo escuro
// passam de 4,5 para 1, o mínimo recomendado para texto.
export const COLORS = {
  red: "#D42F44",
  // Vermelho mais claro, para textos e erros em cima do fundo escuro
  redLight: "#F0566A",
  white: "#FFFFFF",
  background: "#0F1016",
  panel: "#1A1B24",
  panelLight: "#232430",
  line: "#2C2D3A",
  text: "#F2F2F7",
  muted: "#9C9CB0",
  // Status do Pokémon no time: capturado (verde) ou quero capturar (amarelo)
  green: "#5FD38D",
  yellow: "#F2C94C",
};

// Cores das faixas de aviso: fundo claro e texto escuro, para ter bom contraste
export const ALERT_COLORS = {
  danger: { background: "#F8D7DA", text: "#7A1F27" },
  success: { background: "#D4EDDA", text: "#1E5B2C" },
  info: { background: "#D1ECF1", text: "#0C4A57" },
};

// Cor de cada tipo de Pokémon (as mesmas cores que as wikis usam)
export const TYPE_COLORS = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

// Nome de cada tipo em português
export const TYPE_LABELS = {
  normal: "Normal",
  fire: "Fogo",
  water: "Água",
  electric: "Elétrico",
  grass: "Planta",
  ice: "Gelo",
  fighting: "Lutador",
  poison: "Venenoso",
  ground: "Terrestre",
  flying: "Voador",
  psychic: "Psíquico",
  bug: "Inseto",
  rock: "Pedra",
  ghost: "Fantasma",
  dragon: "Dragão",
  dark: "Sombrio",
  steel: "Aço",
  fairy: "Fada",
};

// Cor de um tipo com transparência, para fundos e bordas.
// "alpha" é a transparência em hexadecimal: "26" fica bem fraquinho e "66" mais forte.
export function getTypeColor(type, alpha = "") {
  return TYPE_COLORS[type] + alpha;
}
