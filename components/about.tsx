import { Card, CardContent } from "@/components/ui/card"
import { Code, Lightbulb, Users } from "lucide-react"

interface AboutProps {
  language: "es" | "en"
}

const content = {
  es: {
    title: "Acerca de mí",
    description:
      "Soy un Software Engineer con pasión por el desarrollo web moderno y la creación de aplicaciones escalables. Me especializo en tecnologías frontend y backend, siempre buscando las mejores prácticas y soluciones innovadoras.",
    values: [
      {
        icon: Code,
        title: "Código Limpio",
        description:
          "Escribo código mantenible, escalable y bien documentado siguiendo las mejores prácticas de la industria.",
      },
      {
        icon: Lightbulb,
        title: "Innovación",
        description: "Siempre busco nuevas tecnologías y metodologías para resolver problemas de manera creativa.",
      },
      {
        icon: Users,
        title: "Colaboración",
        description: "Trabajo efectivamente en equipos multidisciplinarios, comunicando ideas técnicas de forma clara.",
      },
    ],
  },
  en: {
    title: "About Me",
    description:
      "I am a Software Engineer with a passion for modern web development and creating scalable applications. I specialize in frontend and backend technologies, always seeking best practices and innovative solutions.",
    values: [
      {
        icon: Code,
        title: "Clean Code",
        description: "I write maintainable, scalable, and well-documented code following industry best practices.",
      },
      {
        icon: Lightbulb,
        title: "Innovation",
        description: "I always seek new technologies and methodologies to solve problems creatively.",
      },
      {
        icon: Users,
        title: "Collaboration",
        description: "I work effectively in multidisciplinary teams, communicating technical ideas clearly.",
      },
    ],
  },
}

export function About({ language }: AboutProps) {
  const t = content[language]

  return (
    <section id="acerca" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{t.title}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.values.map((value, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg gradient-primary">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-pretty">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
