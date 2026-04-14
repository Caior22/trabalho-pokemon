export async function getPokemons() {
  const res = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=151"
  );

  if (!res.ok) {
    throw new Error("Erro ao buscar Pokémons");
  }

  return res.json();
}

export async function getPokemon(id) {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${id}`
  );

  if (!res.ok) {
    return null;
  }

  return res.json();
}