type AttendeeCounterFormProps = {
  maxAdults: number;
  maxChildren: number;
};

export function AttendeeCounterForm({
  maxAdults,
  maxChildren,
}: AttendeeCounterFormProps) {
  return (
    <form className="rounded-[2rem] border border-pink-200 bg-white/80 p-6 shadow-[0_24px_80px_-44px_rgba(190,24,93,0.6)]">
      <h1 className="text-2xl font-bold text-pink-950">Confirmar asistencia</h1>
      <p className="mt-2 text-sm leading-6 text-pink-900/75">
        Esta pantalla ya respeta la logica del proyecto: confirmar lleva al paso para capturar adultos y ninos.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="rounded-2xl bg-pink-50 p-4">
          <span className="block text-sm font-semibold text-pink-900">
            Adultos
          </span>
          <span className="mt-1 block text-xs text-pink-700">
            Maximo permitido: {maxAdults}
          </span>
          <input
            type="number"
            min={0}
            max={maxAdults}
            defaultValue={0}
            className="mt-3 w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-pink-950 outline-none"
          />
        </label>

        <label className="rounded-2xl bg-pink-50 p-4">
          <span className="block text-sm font-semibold text-pink-900">Ninos</span>
          <span className="mt-1 block text-xs text-pink-700">
            Maximo permitido: {maxChildren}
          </span>
          <input
            type="number"
            min={0}
            max={maxChildren}
            defaultValue={0}
            className="mt-3 w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-pink-950 outline-none"
          />
        </label>
      </div>

      <label className="mt-4 block rounded-2xl bg-pink-50 p-4">
        <span className="block text-sm font-semibold text-pink-900">
          Mensaje opcional
        </span>
        <textarea
          rows={4}
          className="mt-3 w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-pink-950 outline-none"
          placeholder="Comentarios para la festejada"
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
      >
        Guardar respuesta
      </button>
    </form>
  );
}

