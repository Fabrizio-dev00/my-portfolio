import { Metadata } from "next";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre Mí",
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skills = [
    "JavaScript/TypeScript",
    "React & Next.js",
    "Node.js & Express",
    "PostgreSQL & MongoDB",
    "Tailwind CSS",
    "Git & GitHub",
    "Docker",
    "AWS",
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Perfil
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-12">
          Sobre Mí
        </h1>

        <div className="grid md:grid-cols-3 gap-10 mb-16 items-start">
          <div className="md:col-span-1">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              ¡Hola! Soy {personalInfo.name}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Soy un desarrollador full stack apasionado por crear
                experiencias web excepcionales. Me especializo en construir
                aplicaciones modernas y escalables con tecnologías actuales.
              </p>
              <p>
                Mi enfoque está en escribir código limpio, mantenible y
                eficiente, siempre buscando las mejores prácticas y las últimas
                tecnologías para entregar productos de alta calidad.
              </p>
              <p>
                Cuando no estoy programando, me gusta contribuir a proyectos de
                código abierto, escribir artículos técnicos y aprender nuevas
                tecnologías.
              </p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shrink-0" />
                <p className="font-medium text-slate-700 text-sm">{skill}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
