"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Github, Linkedin, Send } from "lucide-react"

interface ContactProps {
  language: "es" | "en"
}

const content = {
  es: {
    title: "Contáctame",
    subtitle: "Hablemos sobre tu próximo proyecto",
    form: {
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      send: "Enviar Mensaje",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "tu@email.com",
      messagePlaceholder: "Cuéntame sobre tu proyecto...",
    },
    links: [
      {
        icon: Mail,
        label: "Email",
        value: "andre@example.com",
        href: "mailto:andre@example.com",
      },
      {
        icon: Github,
        label: "GitHub",
        value: "github.com/andregarcia",
        href: "https://github.com/andregarcia",
      },
      {
        icon: Linkedin,
        label: "LinkedIn",
        value: "linkedin.com/in/andregarcia",
        href: "https://linkedin.com/in/andregarcia",
      },
    ],
  },
  en: {
    title: "Contact Me",
    subtitle: "Let's talk about your next project",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Tell me about your project...",
    },
    links: [
      {
        icon: Mail,
        label: "Email",
        value: "andre@example.com",
        href: "mailto:andre@example.com",
      },
      {
        icon: Github,
        label: "GitHub",
        value: "github.com/andregarcia",
        href: "https://github.com/andregarcia",
      },
      {
        icon: Linkedin,
        label: "LinkedIn",
        value: "linkedin.com/in/andregarcia",
        href: "https://linkedin.com/in/andregarcia",
      },
    ],
  },
}

export function Contact({ language }: ContactProps) {
  const t = content[language]
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{t.title}</h2>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-xl">{t.form.send}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    {t.form.name}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder={t.form.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    {t.form.email}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t.form.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    {t.form.message}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t.form.messagePlaceholder}
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gradient-primary text-white hover:opacity-90">
                  <Send className="mr-2 h-4 w-4" />
                  {t.form.send}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Links */}
          <div className="space-y-6">
            {t.links.map((link, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <link.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">{link.label}</h3>
                      <p className="text-muted-foreground">{link.value}</p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
