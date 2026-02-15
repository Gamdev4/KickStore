export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-8 text-center text-sm text-neutral-600 dark:text-neutral-300 sm:flex-row sm:justify-between">
      
        <p>
          &copy; {new Date().getFullYear()} Jonatan Perez.  
          <span className="ml-1 text-neutral-500">MIT License.</span>
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://uclassbook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black dark:hover:text-white transition"
          >
            uClassbook
          </a>

          <span className="text-neutral-400">•</span>

          <a
            href="https://github.com/Gamdev4/KickStore"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black dark:hover:text-white transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
