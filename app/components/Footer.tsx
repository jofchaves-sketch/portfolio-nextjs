export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-10 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-sm text-purple-200 opacity-70">
          © {new Date().getFullYear()} - SeuNome.dev
        </p>

        <div className="flex gap-4 text-sm">
          <a
            href="https://github.com/seuusuario"
            target="_blank"
            className="hover:text-pink-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/seuusuario"
            target="_blank"
            className="hover:text-pink-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:seuemail@email.com"
            className="hover:text-pink-400 transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}