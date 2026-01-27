
export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-32  bg-white dark:bg-black sm:items-start">
        <section className="flex flex-col gap-6">
          <nav className="w-full flex justify-center py-8">
            <ul className="flex gap-8 text-sm font-medium text-zinc-700 dark:text.zinc-400">
                 <li>Inicio</li>
    <li>Sobre mí</li>
    <li>Proyectos</li>
    <li>Contacto</li>
            </ul>
          </nav>
          </section>
          <section className="flex items-center gap-16 py-24">

            <div className="flex-1">
  <h1 className="text-4xl font-bold text-black dark:text-white">
    Hola, soy Esteban
  </h1>

  <p className="mt-6 text-zinc-600 dark:text-zinc-400">
    Desarrollador Frontend enfocado en crear experiencias web modernas.
  </p>
</div>
<div className="flex-1">
  <div className="h-64 w-full rounded-2xl bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
    Imagen aquí
  </div>
</div>


</section>

       
      </main>
    </div>
  );
}
