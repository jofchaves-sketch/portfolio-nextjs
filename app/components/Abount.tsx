export default function About() {
  return (
    <section id="about" className="grid md:grid-cols-2 gap-10 items-center">
      <div className="glass p-6 rounded-2xl">
        <h2 className="text-2xl text-pink-400 mb-3">Sobre Mim</h2>
        <p>
          Tecnóloga em Processamento de Dados - UNICID Técnico em Informática - Etec Centro Paula Souza Técnico em Redes de Computadores - UFPI
        </p>
      </div>

      <div className="glass p-6 rounded-2xl">
        <h3 className="text-pink-300 mb-2">Stack</h3>
        <div className="flex flex-wrap gap-2">
          {[".NET", "Python", "Next.js", "Docker", "ML"].map((tech) => (
            <span key={tech} className="px-3 py-1 bg-pink-400/20 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}