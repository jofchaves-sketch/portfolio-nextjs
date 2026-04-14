export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center relative">

      {/* blobs */}
      <div className="absolute w-[300px] h-[300px] bg-pink-400 blur-[100px] opacity-30 top-10 left-10"></div>
      <div className="absolute w-[300px] h-[300px] bg-purple-400 blur-[100px] opacity-30 bottom-10 right-10"></div>

      <h2 className="text-4xl md:text-5xl font-bold gradient-text">
        Josineide Faustino Chaves
      </h2>

      <p className="mt-4 text-purple-200">
        Pedagogia | Finanças | Estutande de TI
      </p>

      <a
        href="#projects"
        className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:scale-105 transition"
      >
        Ver Projetos
      </a>
    </section>
  );
}