import FormularioBusqueda from "./components/FormularioBusqueda";
import PokemonCard from "./components/PokemonCard";
import logoPokeApi from "./assets/pokeapi.png";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    consultarAPI();
  }, []);

  const consultarAPI = async (nombrePokemon = 60) => {
    //consultar a la api
    try {
      setLoading(true)
      setError(null)
      setPokemon(null)
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`);
      console.log(response);
      if (response.ok) {
        const data = await response.json();
        console.log(data);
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
        setPokemon(formattedPokemon);
      }else{
        //el caso del 404 pokemon que no existe
        throw new Error('No encontramos ningún pokemon con ese nombre')
      }
    } catch (err) {
      console.error(err);
      setError(err.message)
    } finally {
      setLoading(false)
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
        <FormularioBusqueda consultarAPI={consultarAPI}></FormularioBusqueda>
        {/* <p>mostrar error</p> */}
      
        {
          error ? <p className="text-red-500 text-center bg-red-200 py-2 rounded-2xl mt-4">{error}</p> : null
        }
        {/* si tengo datos en pokemon mostramos la card */}
        {
          pokemon ? <PokemonCard pokemon={pokemon}></PokemonCard> : null
        }
      </main>
    </div>
  );
}

export default App;
