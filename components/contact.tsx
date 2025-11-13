"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, Download } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/contexts/language-context"

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t, language } = useLanguage()

  const handleDownloadCV = () => {
    const cvFile = language === "es" ? "/CV ESPAÑOL.pdf" : "/CV ENGLISH.pdf"
    const link = document.createElement("a")
    link.href = cvFile
    link.download = cvFile.split("/").pop() || "CV.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="contact" className="py-24" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{t.contact.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.contact.subtitle}</p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{t.contact.cardTitle}</CardTitle>
                <CardDescription>{t.contact.cardDescription}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <a
                    href="mailto:juanjosegomezsanche@gmail.com"
                    className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{t.contact.email}</div>
                      <div className="text-sm text-muted-foreground">juanjosegomezsanche@gmail.com</div>
                    </div>
                  </a>

                  <a
                    href="https://github.com/xoan04"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Github className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{t.contact.github}</div>
                      <div className="text-sm text-muted-foreground">{t.contact.githubDesc}</div>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/juan-jose-gomez-962418249/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Linkedin className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{t.contact.linkedin}</div>
                      <div className="text-sm text-muted-foreground">{t.contact.linkedinDesc}</div>
                    </div>
                  </a>
                </div>

                <Button className="w-full" size="lg" onClick={handleDownloadCV}>
                  <Download className="mr-2 h-4 w-4" />
                  {t.contact.downloadCV}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-16 text-center text-sm text-muted-foreground"
      >
        <p>
          © {new Date().getFullYear()} Juan José Gómez Sánchez. {t.contact.footer}
        </p>
      </motion.footer>
    </section>
  )
}
