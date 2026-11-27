"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import MinecraftCharacter from "@/components/minecraft-character"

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
            <div className="relative aspect-square w-full">
              <MinecraftCharacter className="absolute inset-0 h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}