import Image from "next/image";
import Link from "next/link";
import { projects, personalInfo } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Fondo decorativo */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-slate-50" />
        <div className="absolute -top-24 -left-24 -z-10 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
        <div className="absolute -top-10 -right-24 -z-10 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 py-24 text-center">
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 blur-md opacity-60" />
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              className="relative rounded-full object-cover ring-4 ring-white shadow-lg"
              priority
              sizes="128px"
            />
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-600 shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Disponible para nuevos proyectos
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4">
            Hola, soy{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-medium text-slate-600 mb-6">
            {personalInfo.title}
          </p>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10">
            {personalInfo.description}
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/projects"
              className="px-7 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 hover:shadow-indigo-600/40 transition-all"
            >
              Ver Proyectos
            </Link>
            <Link
              href="/contact"
              className="px-7 py-3 rounded-xl bg-white text-slate-700 font-medium border border-slate-200 shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition-all"
            >
              Contáctame
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Portafolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
            Proyectos Destacados
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Algunos de los proyectos en los que he trabajado recientemente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:gap-3 transition-all"
          >
            Ver todos los proyectos
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
