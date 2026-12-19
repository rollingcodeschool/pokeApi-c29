const TYPE_COLORS = {
  fire: "bg-orange-500",
  water: "bg-blue-500",
  grass: "bg-emerald-500",
  electric: "bg-yellow-400 text-slate-900",
  psychic: "bg-pink-500",
  ice: "bg-cyan-400 text-slate-900",
  dragon: "bg-indigo-600",
  dark: "bg-slate-800",
  fairy: "bg-pink-300 text-slate-900",
  normal: "bg-stone-400",
  fighting: "bg-red-700",
  flying: "bg-sky-400",
  poison: "bg-purple-600",
  ground: "bg-amber-600",
  rock: "bg-stone-600",
  bug: "bg-lime-600",
  ghost: "bg-violet-800",
  steel: "bg-slate-500",
};



const PokemonCard = ({ pokemon }) => {
  return (
    <article className="bg-white mt-8 rounded-2xl overflow-hidden max-w-sm mx-auto border-slate-200">
      {/* cabecera de la card */}
      <div className="bg-slate-200 p-6 flex flex-col items-center">
        <span className="self-end text-xs font-bold text-slate-400">
          #{String(pokemon.id).padStart(4, "0")}
        </span>
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="w-48 h-48 object-contain"
        />
      </div>
      {/* cuerpo de la card */}
      <div className="p-6 text-center">
        <h3 className="text-2xl font-extrabold text-slate-800 mb-3">
          {pokemon.name}
        </h3>
        {/* badges de tipos */}
        {/* <div className="mb-5">
          {pokemon.types.map((item) => (
            <span className={`${TYPE_COLORS[type]} py-1 px-3 rounded-full mx-1 uppercase font-bold text-sm`} key={type}>
              {item}
            </span>
          ))}
        </div> */}
        {/* datos del pokemon */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-300 text-sm">
          <div>
            <p className="font-medium text-slate-400">Altura</p>
            <p className="text-slate-700 font-bold text-base">
              {pokemon.height} m
            </p>
          </div>
          <div>
            <p className="font-medium text-slate-400">Peso</p>
            <p className="text-slate-700 font-bold text-base">
              {pokemon.weight} Kg
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PokemonCard;
