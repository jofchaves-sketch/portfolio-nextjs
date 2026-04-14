import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="grid md:grid-cols-2 gap-10 items-center">
      <div className="flex justify-center">
        <div className="relative">
          <Image
            src="/images/profile.jpg"
            alt="Foto de perfil"
            width={300}
            height={300}
            className="rounded-2xl object-cover shadow-xl"
          />

          <div className="absolute inset-0 rounded-2xl bg-pink-400/20 blur-2xl -z-10"></div>
        </div>
      </div>

      <div className="glass p-6 rounded-2xl">
        <h2 className="text-2xl text-pink-400 mb-3">Sobre Mim</h2>
        <p>
          Tecnóloga em Processamento de Dados - UNICID Técnico em Informática - Etec Centro Paula Souza Técnico em Redes de Computadores - UFPI
        </p>
      </div>
    </section>
  );
}