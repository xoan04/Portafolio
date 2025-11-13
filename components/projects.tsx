"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/contexts/language-context"

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  const projects = [
    {
      title: t.projects.jobPortal.title,
      description: t.projects.jobPortal.description,
      image: "/yakka.png",
      tags: ["Flutter", "Firebase", "Cloud Functions"],
    },
    {
      title: t.projects.foqqus.title,
      description: t.projects.foqqus.description,
      image: "/foqqus.png",
      tags: ["React", "Next.js", "TailwindCSS", "Firebase"],
    },
    {
      title: t.projects.macroPartes.title,
      description: t.projects.macroPartes.description,
      image: "/macropartes.png",
      tags: ["React", "Next.js", "TailwindCSS"],
    },
    {
      title: t.projects.bvnaSearch.title,
      description: t.projects.bvnaSearch.description,
      image: "/bavana.png",
      tags: ["React", "Next.js", "TailwindCSS"],
    },
    {
      title: t.projects.oceanoScuba.title,
      description: t.projects.oceanoScuba.description,
      image: "/scuba.png",
      tags: ["React", "Next.js", "TailwindCSS"],
    },
  ]

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{t.projects.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.projects.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-xl transition-shadow group">
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
