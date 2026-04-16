"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Instagram, Facebook } from "lucide-react"

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com",
    label: "Síguenos en LinkedIn"
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://instagram.com",
    label: "Síguenos en Instagram"
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://facebook.com",
    label: "Síguenos en Facebook"
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com",
    label: "Ver nuestro código en GitHub"
  }
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          {/* Social Links */}
          <div className="flex gap-4 mb-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-border mb-8" />

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Impulsa Tu Futuro. Todos los derechos reservados.
          </p>

          {/* Tagline */}
          <p className="text-xs text-muted-foreground/70 mt-2 text-center">
            Construyendo puentes hacia un futuro mejor
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
