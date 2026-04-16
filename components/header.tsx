"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function Header() {
  return (
    <header className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center max-w-4xl mx-auto"
      >
        {/* Logo */}
        <div className="relative w-full max-w-md h-32 md:h-40 mb-8">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20IMPULSA%20TU%20FUTURO%20textura%20color-2BJJerBMIIrrhF9HMxsexmHbf0JSTI.jpg"
            alt="Logo Impulsa Tu Futuro"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
          PROYECTO IMPULSA TU FUTURO
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl leading-relaxed text-pretty">
          Atención personalizada de personas vulnerables
        </p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 bg-primary/50 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Navigation */}
      <nav className="absolute top-6 right-6 flex items-center gap-4 md:gap-6">
        <a
          href="#sobre-mi"
          className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Sobre Mí
        </a>
        <a
          href="#proyectos"
          className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Proyectos
        </a>
        <a
          href="#contacto"
          className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Contacto
        </a>
        <a
          href="/tareas"
          className="text-sm font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-colors"
        >
          Tareas
        </a>
      </nav>
    </header>
  )
}
