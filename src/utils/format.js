// Mostra o número no formato da Pokédex (ex: 1 vira "#001")
export function formatNumber(id) {
  return "#" + String(id).padStart(3, "0");
}

// Troca o ponto pela vírgula (ex: 0.7 vira "0,7")
export function formatDecimal(value) {
  return String(value).replace(".", ",");
}
