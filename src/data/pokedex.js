import { GENERATIONS } from "./generations";
import { POKEMON } from "./pokemon";
import { ELITE_FOUR, GYM_LEADERS } from "./trainers";

// Funções para buscar os dados da Pokédex, que ficam dentro do próprio app.
// Assim o app funciona sem servidor: só as imagens e os gritos vêm da internet.

// Imagens no estilo do Pokémon HOME (do site PokémonDB) e gritos do Pokémon Showdown
const IMAGE_FOLDER = "https://img.pokemondb.net/sprites/home/normal/";
const SHINY_IMAGE_FOLDER = "https://img.pokemondb.net/sprites/home/shiny/";
const CRY_FOLDER = "https://play.pokemonshowdown.com/audio/cries/";

// Nome do arquivo a partir do nome do Pokémon.
// Ex: "Charmander" vira "charmander", "Mr. Mime" vira "mr-mime" e "Nidoran♀" vira "nidoran-f".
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

// Versão shiny (a cor rara) da imagem
export function getShinyImageUrl(name) {
  return SHINY_IMAGE_FOLDER + getFileName(name) + ".png";
}

// Som que o Pokémon faz (o "grito")
export function getCryUrl(name) {
  return CRY_FOLDER + getFileName(name) + ".mp3";
}

export function getGenerations() {
  return GENERATIONS;
}

export function getGeneration(id) {
  return GENERATIONS.find((generation) => generation.id === id);
}

// Os 45 Pokémon (iniciais e evoluções), na ordem da Pokédex
export function getAllPokemon() {
  return POKEMON;
}

export function getPokemon(id) {
  return POKEMON.find((pokemon) => pokemon.id === id);
}

// Os 3 iniciais de uma geração
export function getStarters(generationId) {
  return POKEMON.filter((pokemon) => pokemon.starter && pokemon.generation === generationId);
}

// A linha de evolução de um Pokémon, do primeiro ao último estágio
export function getEvolutions(id) {
  const pokemon = getPokemon(id);
  return POKEMON.filter((item) => item.firstStageId === pokemon.firstStageId);
}

// Os 8 líderes de ginásio de uma geração, na ordem das insígnias
export function getGymLeaders(generationId) {
  return GYM_LEADERS.filter((leader) => leader.generation === generationId);
}

// Os 4 membros da Elite dos 4 de uma geração, na ordem em que são enfrentados
export function getEliteFour(generationId) {
  return ELITE_FOUR.filter((member) => member.generation === generationId);
}
