export default function Header() {
  return (
    <header className="fixed w-full flex justify-between items-center px-10 py-5 glass z-50">
      <h1 className="font-bold gradient-text text-lg">
        Meu Portfolio
      </h1>

      <nav className="space-x-6 text-sm">
        <a href="#about" className="hover:text-pink-400">Sobre</a>
        <a href="#projects" className="hover:text-pink-400">Projetos</a>
      </nav>
    </header>
  );
}