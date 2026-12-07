// Regras do formulário de um Pokémon do time
export const NICKNAME_MIN_LENGTH = 2;
export const NICKNAME_MAX_LENGTH = 20;
export const GAME_MIN_LENGTH = 2;
export const GAME_MAX_LENGTH = 40;
export const LEVEL_MIN = 1;
export const LEVEL_MAX = 100;

// Confere os campos antes de salvar.
// Devolve um objeto com a mensagem de erro de cada campo errado (ex: { level: "..." }).
// Se voltar vazio, está tudo certo.
export function validateMember(values) {
  const errors = {};

  const nickname = values.nickname.trim();
  if (!nickname) {
    errors.nickname = "Dê um apelido para o seu Pokémon.";
  } else if (nickname.length < NICKNAME_MIN_LENGTH) {
    errors.nickname = `O apelido precisa ter pelo menos ${NICKNAME_MIN_LENGTH} letras.`;
  }

  if (!values.speciesId) {
    errors.speciesId = "Escolha qual Pokémon ele é.";
  }

  // O nível chega como texto do campo; Number() transforma em número
  const levelText = values.level.trim();
  const level = Number(levelText);
  if (!levelText) {
    errors.level = "Informe o nível.";
  } else if (!Number.isInteger(level) || level < LEVEL_MIN || level > LEVEL_MAX) {
    errors.level = `O nível é um número inteiro de ${LEVEL_MIN} a ${LEVEL_MAX}.`;
  }

  const game = values.game.trim();
  if (!game) {
    errors.game = "Informe em qual jogo ele está.";
  } else if (game.length < GAME_MIN_LENGTH) {
    errors.game = `O nome do jogo precisa ter pelo menos ${GAME_MIN_LENGTH} letras.`;
  }

  return errors;
}
