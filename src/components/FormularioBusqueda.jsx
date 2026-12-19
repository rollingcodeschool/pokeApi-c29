import { useForm } from "react-hook-form";

const FormularioBusqueda = ({ consultarAPI }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const pokemonListo = data.nombrePokemon.trim()
    console.log(data);
    console.log(pokemonListo);
    consultarAPI(pokemonListo)
    reset()
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border border-slate-200 bg-white p-6 rounded-2xl shadow-md shadow-slate-500"
    >
      <label htmlFor="" className="block text-sm font-semibold text-slate-800">
        Buscar Pokémon por número o nombre
      </label>
      <div className="mt-3 flex flex-col md:flex-row gap-2">
        <input
          type="text"
          placeholder="Ej: pikachu, charizard, 25..."
          className="flex-1 p-1.5 border rounded-lg outline-none border-slate-300 focus:border-red-500 focus:ring-2 focus:ring-red-200"
          {...register("nombrePokemon", {
            required: "El nombre o número del pokemon es obligatorio",
            // minLength:{
            //   value: 3,
            //   message:'El pokemon debe tener como mínimo 3 caracteres'
            // },
            maxLength:{
              value: 100,
              message:'El nombre del pokemon debe tener como maximo 100 caracteres'
            },
            pattern:{
              value:/^[a-zA-Z0-9]+$/,
              message:'El nombre o número del pokemon debe tener caracteres de la A-Z mayusculas o minusculas y/o digitos del 0-9 '
            }
          })}
        />

        {/* {
          errors.nombrePokemon ? <p className="text-red-500 text-center bg-red-200 py-2 rounded-2xl mt-4">{errors.nombrePokemon?.message}</p> :null
        } */}

        <button className="bg-red-600 py-2 px-5 rounded-lg text-white font-semibold hover:bg-red-700 cursor-pointer transition-colors">
          Buscar
        </button>
      </div>
      {errors.nombrePokemon && (
        <p className="text-red-500 bg-red-200 py-2 px-2 rounded-2xl mt-4">
          {errors.nombrePokemon.message}
        </p>
      )}
    </form>
  );
};

export default FormularioBusqueda;
