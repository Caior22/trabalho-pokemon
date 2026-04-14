import { getPokemon } from "@/lib/api";

export default async function PokemonPage({ params }) {
  const { id } = await params;

  console.log("ID:", id);

  const pokemon = await getPokemon(id);

  if (!pokemon) {
    return (
      <div>
        Pokémon não encontrado 😢
      </div>
    );
  }

  return (
    <div>
      <h1 className="capitalize">{pokemon.name}</h1>

      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
      />

      <p>Altura: {pokemon.height}</p>
      <p>Peso: {pokemon.weight}</p>
    </div>
  );
}