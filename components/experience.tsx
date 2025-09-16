import { Card, CardContent } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

interface ExperienceProps {
  language: "es" | "en"
}

const content = {
  es: {
    title: "Experiencia Laboral",
    experiences: [
      {
        position: "Senior Software Engineer",
        company: "TechCorp Solutions",
        period: "2022 - Presente",
        responsibilities: [
          "Liderar el desarrollo de aplicaciones web escalables usando React y Node.js",
          "Mentorizar a desarrolladores junior y revisar código",
          "Implementar mejores prácticas de DevOps y CI/CD",
          "Colaborar con equipos de diseño y producto para definir requisitos técnicos",
        ],
      },
      {
        position: "Full Stack Developer",
        company: "StartupXYZ",
        period: "2020 - 2022",
        responsibilities: [
          "Desarrollar y mantener aplicaciones web usando Vue.js y Express",
          "Diseñar y optimizar bases de datos PostgreSQL",
          "Integrar APIs de terceros y servicios de pago",
          "Participar en la arquitectura de microservicios",
        ],
      },
      {
        position: "Frontend Developer",
        company: "Digital Agency",
        period: "2019 - 2020",
        responsibilities: [
          "Crear interfaces de usuario responsivas con HTML, CSS y JavaScript",
          "Colaborar con diseñadores para implementar mockups pixel-perfect",
          "Optimizar rendimiento web y SEO",
          "Mantener y actualizar sitios web existentes",
        ],
      },
    ],
  },
  en: {
    title: "Work Experience",
    experiences: [
      {
        position: "Senior Software Engineer",
        company: "TechCorp Solutions",
        period: "2022 - Present",
        responsibilities: [
          "Lead development of scalable web applications using React and Node.js",
          "Mentor junior developers and conduct code reviews",
          "Implement DevOps best practices and CI/CD pipelines",
          "Collaborate with design and product teams to define technical requirements",
        ],
      },
      {
        position: "Full Stack Developer",
        company: "StartupXYZ",
        period: "2020 - 2022",
        responsibilities: [
          "Develop and maintain web applications using Vue.js and Express",
          "Design and optimize PostgreSQL databases",
          "Integrate third-party APIs and payment services",
          "Participate in microservices architecture",
        ],
      },
      {
        position: "Frontend Developer",
        company: "Digital Agency",
        period: "2019 - 2020",
        responsibilities: [
          "Create responsive user interfaces with HTML, CSS, and JavaScript",
          "Collaborate with designers to implement pixel-perfect mockups",
          "Optimize web performance and SEO",
          "Maintain and update existing websites",
        ],
      },
    ],
  },
}

export function Experience({ language }: ExperienceProps) {
  const t = content[language]

  return (
    <section id="experiencia" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{t.title}</h2>
        </div>

        <div className="space-y-8">
          {t.experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold">{exp.position}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 sm:mt-0">{exp.period}</p>
                    </div>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground text-pretty">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
