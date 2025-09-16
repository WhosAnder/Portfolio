"use client"

import { useState } from "react"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Education } from "@/components/education"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"

export default function Home() {
  const [language, setLanguage] = useState<"es" | "en">("es")

  return (
    <main className="min-h-screen bg-background">
      <Navigation language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <About language={language} />
      <Projects language={language} />
      <Education language={language} />
      <Experience language={language} />
      <Skills language={language} />
      <Contact language={language} />
    </main>
  )
}
