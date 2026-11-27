"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import MinecraftCharacter from "@/components/minecraft-character"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section id="home" className="relative py-6 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_minmax(260px,360px)] md:gap-10 lg:grid-cols-[1fr_400px]">
          <div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              Hi, I&apos;m <span className="gradient-text">Phoeurn Kimhor</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              <span>Data Scientist / AI Engineer</span>
            </p>
            <div className="mt-3 flex gap-2">
              <Button asChild size="sm" className="rounded-full">
                <Link href="#contact">Get In Touch</Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="https://github.com/kimhorP" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="https://www.linkedin.com/in/kimhor-phoeurn" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="mailto:phoeurnkimhor@gmail.com" aria-label="Email">
                  <Mail className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[260px] md:max-w-none">
            <motion.figure
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="relative mx-auto mb-6 w-fit max-w-full rounded-lg border border-primary/40 bg-card px-4 py-2.5 text-center shadow-sm"
            >
              <p className="text-xs leading-relaxed sm:text-sm">
                <span className="text-primary">&ldquo;</span>
                Without data, you&apos;re just a person with an opinion.
                <span className="text-primary">&rdquo;</span>
              </p>
              <figcaption className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                Thomas Redman
              </figcaption>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-primary/40 bg-card"
              />
            </motion.figure>
            <div className="relative aspect-square w-full">
              <MinecraftCharacter className="absolute inset-0 h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}