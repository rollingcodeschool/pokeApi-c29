import FormularioBusqueda from "./components/FormularioBusqueda";
import PokemonCard from "./components/PokemonCard";
import logoPokeApi from "./assets/pokeapi.png";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [pokemon, setPokemon] = useState({});

  useEffect(() => {
     consultarAPI();
  }, []);

  const consultarAPI = async () => {
    //consultar a la api
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/2");
    console.log(response);

    if(response.ok){
      const data = await response.json()
      console.log(data)
      //formatear los datos
      const formattedPokemon = {
        id: data.id,
        name: data.name,
        image:
          data.sprites.other["official-artwork"].front_default ||
          data.sprites.front_default,
        types: data.types.map((item) => item.type.name),
        height: data.height / 10, // de decímetros a metros
        weight: data.weight / 10, // de hectogramos a kilogramos
      };
      //guardar en el state pokemon
      setPokemon(formattedPokemon)
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen py-10 px-4">
      <header className="flex flex-col items-center text-center">
        <img src={logoPokeApi} alt="Logo" className="w-44 mb-4" />
        <h1 className="text-red-600 text-4xl font-black tracking-tight">
          Pokedex React + Tailwindcss
        </h1>
        <p className="text-slate-300 mt-2">
          Buscá tu pokémon favorito usando PokéAPI
        </p>
      </header>
      <main className="max-w-4xl mx-auto mt-6">
        <FormularioBusqueda></FormularioBusqueda>
        <PokemonCard pokemon={pokemon}></PokemonCard>
      </main>
    </div>
  );
}

export default App;
