export function formatNumber(id) {
  return "#" + String(id).padStart(3, "0");
}

export function formatDecimal(value) {
  return String(value).replace(".", ",");
}
