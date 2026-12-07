import AsyncStorage from "@react-native-async-storage/async-storage";

// Todo acesso ao AsyncStorage fica neste arquivo. As telas só chamam estas funções.
// O time inteiro é guardado como uma lista em JSON, numa chave só.
const STORAGE_KEY = "@pokedex-app:team";

// Lê o time salvo no celular. Se ainda não tem nada salvo, devolve uma lista vazia.
export async function getTeam() {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

// Grava a lista inteira no celular, por cima da que estava lá
export async function saveTeam(team) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(team));
}

// Cria um Pokémon no time. O id é a data e hora em milissegundos,
// que nunca se repete, e vira texto (ex: "1733512345678").
export async function createMember(data) {
  const team = await getTeam();
  const member = { id: String(Date.now()), ...data };
  await saveTeam([...team, member]);
  return member;
}

// Busca um Pokémon do time pelo id. Devolve null se ele não existir mais.
export async function getMemberById(id) {
  const team = await getTeam();
  return team.find((member) => member.id === id) ?? null;
}

// Troca os dados de um Pokémon do time, mantendo o mesmo id
export async function updateMember(id, data) {
  const team = await getTeam();
  const updatedTeam = team.map((member) => (member.id === id ? { ...member, ...data } : member));
  await saveTeam(updatedTeam);
}

// Tira um Pokémon do time
export async function deleteMember(id) {
  const team = await getTeam();
  await saveTeam(team.filter((member) => member.id !== id));
}
