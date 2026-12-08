import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@pokedex-app:team";

export async function getTeam() {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveTeam(team) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(team));
}

export async function createMember(data) {
  const team = await getTeam();
  const member = { id: String(Date.now()), ...data };
  await saveTeam([...team, member]);
  return member;
}

export async function getMemberById(id) {
  const team = await getTeam();
  return team.find((member) => member.id === id) ?? null;
}

export async function updateMember(id, data) {
  const team = await getTeam();
  const updatedTeam = team.map((member) => (member.id === id ? { ...member, ...data } : member));
  await saveTeam(updatedTeam);
}

export async function deleteMember(id) {
  const team = await getTeam();
  await saveTeam(team.filter((member) => member.id !== id));
}
