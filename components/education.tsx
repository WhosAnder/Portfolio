import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Award } from "lucide-react"

interface EducationProps {
  language: "es" | "en"
}

const content = {
  es: {
    title: "Educación",
    education: [
      {
        degree: "Ingeniería en Sistemas Computacionales",
        institution: "Universidad Tecnológica",
        period: "2018 - 2022",
        description: "Especialización en desarrollo de software, algoritmos y estructuras de datos.",
      },
    ],
    certifications: [
      {
        name: "AWS Certified Developer",
        issuer: "Amazon Web Services",
        year: "2023",
      },
      {
        name: "React Professional Certificate",
        issuer: "Meta",
        year: "2022",
      },
      {
        name: "Full Stack Web Development",
        issuer: "freeCodeCamp",
        year: "2021",
      },
    ],
    certificationsTitle: "Certificaciones",
  },
  en: {
    title: "Education",
    education: [
      {
        degree: "Computer Systems Engineering",
        institution: "Technological University",
        period: "2018 - 2022",
        description: "Specialization in software development, algorithms, and data structures.",
      },
    ],
    certifications: [
      {
        name: "AWS Certified Developer",
        issuer: "Amazon Web Services",
        year: "2023",
      },
      {
        name: "React Professional Certificate",
        issuer: "Meta",
        year: "2022",
      },
      {
        name: "Full Stack Web Development",
        issuer: "freeCodeCamp",
        year: "2021",
      },
    ],
    certificationsTitle: "Certifications",
  },
}

export function Education({ language }: EducationProps) {
  const t = content[language]

  return (
    <section id="educacion" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{t.title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-6">
            {t.education.map((edu, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                        <GraduationCap className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">{edu.degree}</h3>
                      <p className="text-primary font-medium mb-2">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground mb-3">{edu.period}</p>
                      <p className="text-muted-foreground text-pretty">{edu.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold mb-6">{t.certificationsTitle}</h3>
            <div className="space-y-4">
              {t.certifications.map((cert, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                          <Award className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{cert.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {cert.issuer} • {cert.year}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
