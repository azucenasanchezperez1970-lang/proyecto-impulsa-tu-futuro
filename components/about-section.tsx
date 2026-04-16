"use client"

import { motion } from "framer-motion"
import { Heart, Users, Briefcase, Globe } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Atención Personalizada",
    description: "Acompañamiento individual adaptado a las necesidades específicas de cada persona."
  },
  {
    icon: Users,
    title: "Inclusión Social",
    description: "Fomentamos la integración en la comunidad y el acceso a recursos sociales."
  },
  {
    icon: Briefcase,
    title: "Inserción Laboral",
    description: "Orientación y formación para acceder al mercado de trabajo."
  },
  {
    icon: Globe,
    title: "Apoyo a Inmigrantes",
    description: "Especial atención a personas que llegan buscando nuevas oportunidades."
  }
]

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Sobre el Proyecto
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <p className="text-lg text-muted-foreground leading-relaxed text-center text-pretty">
            <span className="font-semibold text-foreground">Impulsa Tu Futuro</span> es un proyecto 
            con el objetivo de la inclusión e inserción sociolaboral de personas vulnerables, 
            especialmente dirigido a personas inmigrantes. Creemos en el potencial de cada individuo 
            y trabajamos día a día para crear puentes entre quienes buscan oportunidades y los 
            recursos disponibles en nuestra comunidad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group p-6 rounded-2xl bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
