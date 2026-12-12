import FormularioBusqueda from "./components/FormularioBusqueda";
import PokemonCard from "./components/PokemonCard";
import logoPokeApi from './assets/pokeapi.png'

function App() {
  return (
    <div className="bg-slate-900 min-h-screen py-10 px-4">
      <header className="flex flex-col items-center text-center">
        <img src={logoPokeApi} alt="Logo" className="w-44 mb-4" />
        <h1 className="text-red-600 text-4xl font-black tracking-tight">Pokedex React + Tailwindcss</h1>
        <p className="text-slate-300 mt-2">Buscá tu pokémon favorito usando PokéAPI</p>
      </header>
      <main className="max-w-4xl mx-auto mt-6">
        <FormularioBusqueda></FormularioBusqueda>
        <PokemonCard></PokemonCard>
      </main>
    </div>
  );
}

export default App;
