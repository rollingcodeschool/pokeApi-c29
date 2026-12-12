const FormularioBusqueda = () => {
  return (
    <form className="border border-slate-200 bg-white p-6 rounded-2xl shadow-md shadow-slate-500">
      <label htmlFor="" className="block text-sm font-semibold text-slate-800">
        Buscar Pokémon por número o nombre
      </label>
      <div className="mt-3 flex flex-col md:flex-row gap-2">
        <input
          type="text"
          placeholder="Ej: pikachu, charizard, 25..."
          className="flex-1 p-1.5 border rounded-lg outline-none border-slate-300 focus:border-red-500 focus:ring-2 focus:ring-red-200"
        />
        <button className="bg-red-600 py-2 px-5 rounded-lg text-white font-semibold hover:bg-red-700 cursor-pointer transition-colors">
          Buscar
        </button>
      </div>
    </form>
  );
};

export default FormularioBusqueda;
