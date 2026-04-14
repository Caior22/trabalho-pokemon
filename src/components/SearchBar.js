"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [value, setValue] = useState("");
  const router = useRouter();

  function handleSearch() {
    router.push(`/pokemon/${value.toLowerCase()}`);
  }

  return (
    <div className="p-4 flex gap-2">
      <input
        className="border p-2"
        placeholder="Buscar Pokémon"
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
}