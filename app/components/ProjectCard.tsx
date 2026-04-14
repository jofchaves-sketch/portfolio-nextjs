type Props = {
  title: string;
  description: string;
  tech: string[];
};

export default function ProjectCard({ title, description, tech }: Props) {
  return (
    <div className="glass p-6 rounded-2xl hover:-translate-y-2 hover:scale-105 transition">
      <h3 className="text-pink-300 mb-2">{title}</h3>
      <p className="text-sm opacity-80">{description}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {tech.map((t) => (
          <span key={t} className="text-xs bg-purple-400/20 px-2 py-1 rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}