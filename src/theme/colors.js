export const COLORS = {
  red: "#D42F44",
  redLight: "#F0566A",
  white: "#FFFFFF",
  background: "#0F1016",
  panel: "#1A1B24",
  panelLight: "#232430",
  line: "#2C2D3A",
  text: "#F2F2F7",
  muted: "#9C9CB0",
  green: "#5FD38D",
  yellow: "#F2C94C",
};

export const ALERT_COLORS = {
  danger: { background: "#F8D7DA", text: "#7A1F27" },
  success: { background: "#D4EDDA", text: "#1E5B2C" },
  info: { background: "#D1ECF1", text: "#0C4A57" },
};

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

export function getTypeColor(type, alpha = "") {
  return TYPE_COLORS[type] + alpha;
}
