const PokemonCard = () => {
  return (
    <article className="bg-white mt-8 rounded-2xl overflow-hidden max-w-sm mx-auto">
      <div className="bg-slate-200 p-6 flex flex-col items-center">
        <span className="self-end">#0000</span>
        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/1.png"
          alt="bulbasaur"
          className="w-48 h-48 object-contain"
        />
        <div>
          <h3 className="text-2xl font-extrabold text-slate-800 mb-3">
            bulbasaur
          </h3>
          {/* badges de tipos */}
          <div className="mb-5">
            <span className="bg-green-300 py-1 px-3 rounded-full mx-1 uppercase font-bold text-sm">
              grass
            </span>
            <span className="bg-purple-400 py-1 px-3 rounded-full uppercase font-bold text-sm">
              poison
            </span>
          </div>
          {/* datos del pokemon */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-500 text-sm">
            <div>
              <p className="font-medium text-slate-800">Altura</p>
              <p>1 m</p>
            </div>
            <div>
              <p className="font-medium text-slate-800">Peso</p>
              <p>1 Kg</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PokemonCard;
