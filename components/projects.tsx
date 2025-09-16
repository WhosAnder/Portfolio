import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

interface ProjectsProps {
  language: "es" | "en"
}

const content = {
  es: {
    title: "Proyectos",
    subtitle: "Algunos de mis trabajos más destacados",
    viewProject: "Ver Proyecto",
    viewCode: "Ver Código",
    projects: [
      {
        title: "E-Commerce Platform",
        description:
          "Plataforma de comercio electrónico completa con carrito de compras, pagos integrados y panel de administración.",
        image: "/modern-ecommerce-dashboard.png",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        liveUrl: "#",
        githubUrl: "#",
      },
      {
        title: "Task Management App",
        description:
          "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones y análisis de productividad.",
        image: "/task-management-app.png",
        technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
        liveUrl: "#",
        githubUrl: "#",
      },
      {
        title: "Weather Dashboard",
        description: "Dashboard meteorológico con pronósticos detallados, mapas interactivos y alertas personalizadas.",
        image: "/weather-dashboard.png",
        technologies: ["Vue.js", "Express", "PostgreSQL", "Chart.js"],
        liveUrl: "#",
        githubUrl: "#",
      },
    ],
  },
  en: {
    title: "Projects",
    subtitle: "Some of my most outstanding work",
    viewProject: "View Project",
    viewCode: "View Code",
    projects: [
      {
        title: "E-Commerce Platform",
        description: "Complete e-commerce platform with shopping cart, integrated payments, and admin panel.",
        image: "/modern-ecommerce-dashboard.png",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        liveUrl: "#",
        githubUrl: "#",
      },
      {
        title: "Task Management App",
        description:
          "Task management application with real-time collaboration, notifications, and productivity analytics.",
        image: "/task-management-app.png",
        technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
        liveUrl: "#",
        githubUrl: "#",
      },
      {
        title: "Weather Dashboard",
        description: "Weather dashboard with detailed forecasts, interactive maps, and custom alerts.",
        image: "/weather-dashboard.png",
        technologies: ["Vue.js", "Express", "PostgreSQL", "Chart.js"],
        liveUrl: "#",
        githubUrl: "#",
      },
    ],
  },
}

export function Projects({ language }: ProjectsProps) {
  const t = content[language]

  return (
    <section id="proyectos" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{t.title}</h2>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="gradient-primary text-white hover:opacity-90">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {t.viewProject}
                  </Button>
                  <Button size="sm" variant="outline">
                    <Github className="mr-2 h-4 w-4" />
                    {t.viewCode}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
