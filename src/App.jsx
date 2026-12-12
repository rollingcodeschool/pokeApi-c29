import FormularioBusqueda from "./components/FormularioBusqueda";

function App() {
  return (
    <div className="bg-slate-900 min-h-screen py-10 px-4">
      <header className="text-center">
        <h1 className="text-red-600 text-4xl font-black tracking-tight">Pokedex React + Tailwindcss</h1>
        <p className="text-slate-300 mt-2">Buscá tu pokémon favorito usando PokéAPI</p>
      </header>
      <main className="max-w-4xl mx-auto mt-6">
        <FormularioBusqueda></FormularioBusqueda>
      </main>
    </div>
  );
}

export default App;
