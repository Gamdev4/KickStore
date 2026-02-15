export function Header() {
  return (
    <header className="sticky top-0 w-full border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black/80 backdrop-blur z-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-6 sm:flex-row sm:justify-between">
        
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
          KICKSTORE
        </h1>

        <nav className="flex gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          <a href="#" className="hover:text-blue-600 transition-colors">
            Inicio
          </a>
          <a href="#products" className="hover:text-blue-600 transition-colors">
            Productos
          </a>
          <a href="#discounts" className="hover:text-blue-600 transition-colors">
            Ofertas
          </a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">
            Contacto
          </a>
        </nav>

        <div className="flex gap-3">
          <button className="rounded-lg border border-neutral-300 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 transition dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900">
            Iniciar sesión
          </button>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 transition">
            Carrito
          </button>
        </div>
      </div>
    </header>
  );
}
