import Link from "next/link";

export default function PokemonCard({ pokemon }) {
  if (!pokemon?.url) return null;

  const id = pokemon.url.split("/").filter(Boolean).pop();

  return (
    <Link href={`/pokemon/${id}`}>
      <div className="card">
        {pokemon.name}
      </div>
    </Link>
  );
}