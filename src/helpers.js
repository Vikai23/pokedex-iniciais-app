import { ARTWORK_URL } from "@config";

export function formatNumber(id) {
  return "#" + String(id).padStart(3, "0");
}

export function formatDecimal(value) {
  return String(value).replace(".", ",");
}

export function getArtworkUrl(id) {
  return `${ARTWORK_URL}/${id}.png`;
}
