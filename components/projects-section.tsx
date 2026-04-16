"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, BookOpen, Handshake, GraduationCap } from "lucide-react"

const projects = [
  {
    icon: BookOpen,
    title: "Talleres de Formación",
    description: "Cursos de idiomas, habilidades digitales y competencias profesionales para mejorar la empleabilidad.",
    tags: ["Formación", "Idiomas", "Digital"]
  },
  {
    icon: Handshake,
    title: "Red de Colaboradores",
    description: "Conectamos con empresas y organizaciones comprometidas con la inclusión laboral y la diversidad.",
    tags: ["Empresas", "Networking", "Empleo"]
  },
  {
    icon: GraduationCap,
    title: "Programa de Mentoría",
    description: "Acompañamiento personalizado con profesionales voluntarios que guían en el proceso de integración.",
    tags: ["Mentoría", "Voluntariado", "Apoyo"]
  }
]

export function ProjectsSection() {
  return (
    <section id="proyectos" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Nuestros Proyectos
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Iniciativas diseñadas para facilitar la integración y el desarrollo personal y profesional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              
              <h3 className="font-semibold text-xl text-foreground mb-3">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
