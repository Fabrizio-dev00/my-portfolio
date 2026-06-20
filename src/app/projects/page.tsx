import { Metadata } from "next";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Explora mi colección de proyectos de desarrollo web y aplicaciones",
  openGraph: {
    title: "Proyectos - Portafolio",
    description: "Explora mi colección de proyectos de desarrollo web",
    images: ["/og-projects.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mb-12">
        <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Trabajo
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
          Mis Proyectos
        </h1>
        <p className="text-lg text-slate-500">
          Una colección de proyectos en los que he trabajado, desde aplicaciones
          web hasta apps móviles y microservicios.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
