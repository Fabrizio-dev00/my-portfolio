import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "mundial-predictor",
    title: "Mundial Predictor",
    description:
      "Aplicación web para predecir resultados del Mundial con estadísticas y rankings de aciertos.",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=928&auto=format&fit=crop",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/Fabrizio-dev00/mundial-predictor",
    featured: true,
  },
  {
    slug: "metrolimago",
    title: "MetroLimaGO",
    description:
      "Aplicación móvil para navegar las rutas y estaciones del Metro de Lima con información de viaje.",
    image:
      "https://images.unsplash.com/photo-1556122071-e404eaedb77f?q=80&w=928&auto=format&fit=crop",
    technologies: ["Kotlin", "Android", "Jetpack Compose"],
    githubUrl: "https://github.com/Fabrizio-dev00/MetroLimaGO",
    featured: true,
  },
  {
    slug: "ecocoins-campus",
    title: "EcoCoins Campus",
    description:
      "Plataforma de gamificación para incentivar el reciclaje en el campus, construida con microservicios.",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=928&auto=format&fit=crop",
    technologies: ["Java", "Spring Boot", "Microservicios"],
    githubUrl: "https://github.com/Fabrizio-dev00/EcoCoins_Microservice",
    featured: true,
  },
  {
    slug: "logiconecta-hub",
    title: "LogiConecta Hub",
    description:
      "Hub de gestión logística para conectar operadores y dar seguimiento a envíos.",
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=928&auto=format&fit=crop",
    technologies: ["TypeScript", "Next.js", "Node.js"],
    githubUrl: "https://github.com/Fabrizio-dev00/logiconecta-hub",
    featured: false,
  },
  {
    slug: "django-crud-autos",
    title: "CRUD de Autos",
    description:
      "Sistema CRUD para la gestión de automóviles desarrollado con Django.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=928&auto=format&fit=crop",
    technologies: ["Python", "Django", "SQLite"],
    githubUrl: "https://github.com/Fabrizio-dev00/django-crud-autos",
    featured: false,
  },
  {
    slug: "dragonball-app",
    title: "Dragon Ball App",
    description:
      "Aplicación que consume la Dragon Ball API mostrando personajes y sus detalles.",
    image:
      "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=928&auto=format&fit=crop",
    technologies: ["JavaScript", "REST API", "HTML/CSS"],
    githubUrl: "https://github.com/Fabrizio-dev00/dragonball-app",
    featured: false,
  },
];

export const personalInfo = {
  name: "Fabrizio Jiménez",
  title: "Full Stack Developer",
  description:
    "Desarrollador apasionado por crear experiencias web excepcionales",
  email: "fabrizio.jimenez@tecsup.edu.pe",
  github: "https://github.com/Fabrizio-dev00",
  linkedin:
    "https://www.linkedin.com/in/fabrizio-harold-jimenez-tejeda-441849324/",
  siteUrl: "https://fabrizio-portfolio.vercel.app",
  avatar: "/avatar.png",
};
