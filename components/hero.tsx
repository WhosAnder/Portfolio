"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Mail } from "lucide-react"

interface HeroProps {
  language: "es" | "en"
}

const content = {
  es: {
    name: "André García",
    role: "Software Engineer",
    tagline:
      "Desarrollador apasionado por crear soluciones tecnológicas innovadoras y experiencias digitales excepcionales.",
    viewProjects: "Ver Proyectos",
    contact: "Contáctame",
    downloadResume: "Descargar CV",
  },
  en: {
    name: "André García",
    role: "Software Engineer",
    tagline: "Passionate developer creating innovative technological solutions and exceptional digital experiences.",
    viewProjects: "View Projects",
    contact: "Contact Me",
    downloadResume: "Download Resume",
  },
}

export function Hero({ language }: HeroProps) {
  const t = content[language]

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance">
              <span className="gradient-text">{t.name}</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground">{t.role}</h2>
          </div>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">{t.tagline}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="gradient-primary text-white hover:opacity-90 transition-opacity"
              onClick={() => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" })}
            >
              {t.viewProjects}
              <ArrowDown className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail className="mr-2 h-4 w-4" />
              {t.contact}
            </Button>
            <Button variant="ghost" size="lg">
              <Download className="mr-2 h-4 w-4" />
              {t.downloadResume}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  )
}
