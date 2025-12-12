import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "./App.css";
function PokemonViewer() {
  const [name, setName] = useState("");

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["pokemon", name],
  queryFn: async ()=>{
    try{
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    return response.data;
    }catch(err){
      if(err.response && err.response.status === 404){
        throw new Error(`the provided pokemon ${name} is invalid`);
      }else{
        throw new Error("An error occurred while fetching the data.");
      }
    }

  },
    enabled: false, // only fetch on button click
    staleTime: 1000 * 60, // 1 min cache
  });

  return (
    <div className="poke-conta">
      <h2>Pokémon Viewer</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value.toLowerCase())}
        placeholder="Enter Pokémon name"
      />
      <button onClick={() => refetch()}>Fetch Pokémon</button>

      {isLoading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}

      {data && (
        <div style={{ marginTop: 20 }}>
          <h3>{data.name}</h3>
          <img src={data.sprites.front_default} alt={data.name} />
          <p>Type: {data.types.map(t => t.type.name).join(", ")}</p>
          <p>Abilities: {data.abilities.map(a => a.ability.name).join(", ")}</p>
        </div>
      )}
    </div>
  );
}

export default PokemonViewer;
