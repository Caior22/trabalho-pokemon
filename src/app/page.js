import { getPokemons } from "@/lib/api";
import PokemonCard from "@/components/PokemonCard";

export default async function Home() {
  const data = await getPokemons();

  return (
    <main className="container">
      <h1 className="title">🧭 PokeExplorer</h1>

      <div className="grid">
        {data.results.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            pokemon={pokemon}
          />
        ))}
      </div>
    </main>
  );
}