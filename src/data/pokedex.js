import { GENERATIONS } from "./generations";
import { POKEMON } from "./pokemon";
import { ELITE_FOUR, GYM_LEADERS } from "./trainers";

const IMAGE_FOLDER = "https://img.pokemondb.net/sprites/home/normal/";
const SHINY_IMAGE_FOLDER = "https://img.pokemondb.net/sprites/home/shiny/";
const CRY_FOLDER = "https://play.pokemonshowdown.com/audio/cries/";

function getFileName(name) {
  return name
    .toLowerCase()
    .replace("♀", "-f")
    .replace("♂", "-m")
    .replaceAll(".", "")
    .replaceAll("'", "")
    .replaceAll(" ", "-");
}

export function getImageUrl(name) {
  return IMAGE_FOLDER + getFileName(name) + ".png";
}

export function getShinyImageUrl(name) {
  return SHINY_IMAGE_FOLDER + getFileName(name) + ".png";
}

export function getCryUrl(name) {
  return CRY_FOLDER + getFileName(name) + ".mp3";
}

export function getGenerations() {
  return GENERATIONS;
}

export function getGeneration(id) {
  return GENERATIONS.find((generation) => generation.id === id);
}

export function getAllPokemon() {
  return POKEMON;
}

export function getPokemon(id) {
  return POKEMON.find((pokemon) => pokemon.id === id);
}

export function getStarters(generationId) {
  return POKEMON.filter((pokemon) => pokemon.starter && pokemon.generation === generationId);
}

export function getEvolutions(id) {
  const pokemon = getPokemon(id);
  return POKEMON.filter((item) => item.firstStageId === pokemon.firstStageId);
}

export function getGymLeaders(generationId) {
  return GYM_LEADERS.filter((leader) => leader.generation === generationId);
}

export function getEliteFour(generationId) {
  return ELITE_FOUR.filter((member) => member.generation === generationId);
}
