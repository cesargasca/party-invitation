export default function AdminLoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-6 py-16">
      <form className="w-full rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_24px_80px_-44px_rgba(190,24,93,0.5)]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
          Acceso admin
        </p>
        <h1 className="mt-4 text-3xl font-black text-pink-950">Iniciar sesion</h1>
        <label className="mt-6 block">
          <span className="mb-2 block text-sm font-semibold text-pink-900">
            Correo
          </span>
          <input
            type="email"
            className="w-full rounded-2xl border border-pink-200 bg-pink-50 px-4 py-3 text-pink-950 outline-none"
          />
        </label>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold text-pink-900">
            Contrasena
          </span>
          <input
            type="password"
            className="w-full rounded-2xl border border-pink-200 bg-pink-50 px-4 py-3 text-pink-950 outline-none"
          />
        </label>
        <button
          type="submit"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
        >
          Entrar
        </button>
      </form>
    </main>
  );
}

