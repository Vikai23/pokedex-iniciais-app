import { API_URL } from "@config";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      `Não foi possível conectar na API (${API_URL}). Confira se a pokedex-api está rodando e o endereço no config.js.`,
    );
  }

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(body?.message ?? `Erro ${response.status} ao buscar os dados.`);
  }
  return body;
}

export function createAccount(name) {
  return request("/trainers", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function login(name) {
  return request("/trainers/login", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function getGenerations() {
  return request("/generations");
}

export function getGeneration(id) {
  return request(`/generations/${id}`);
}

export function getGenerationStarters(id) {
  return request(`/generations/${id}/starters`);
}

export function getGymLeaders(id) {
  return request(`/generations/${id}/gym-leaders`);
}

export function getEliteFour(id) {
  return request(`/generations/${id}/elite-four`);
}

export function getStarters() {
  return request("/pokemon/starters");
}

export function getPokemon(id) {
  return request(`/pokemon/${id}`);
}

export function getEvolutions(id) {
  return request(`/pokemon/${id}/evolutions`);
}
