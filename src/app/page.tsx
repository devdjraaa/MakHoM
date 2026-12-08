export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-xl font-semibold tracking-tight">MakHom</span>
        <a
          href="#contact"
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:hover:bg-white dark:hover:text-zinc-900"
        >
          Nous contacter
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-24">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-500">
          Bientôt en ligne
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Bienvenue sur MakHom.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Notre plateforme est en cours de construction. Revenez très vite pour
          découvrir ce que nous préparons.
        </p>

        <section
          id="contact"
          className="mt-16 grid gap-6 sm:grid-cols-3"
          aria-label="Points clés"
        >
          {[
            { titre: "Simple", texte: "Une expérience claire et rapide." },
            { titre: "Fiable", texte: "Hébergé sur notre propre serveur." },
            { titre: "Évolutif", texte: "De nouvelles fonctions à venir." },
          ].map((item) => (
            <div
              key={item.titre}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h2 className="font-semibold">{item.titre}</h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {item.texte}
              </p>
            </div>
          ))}
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 py-8 text-sm text-zinc-500">
        © MakHom
      </footer>
    </div>
  );
}
