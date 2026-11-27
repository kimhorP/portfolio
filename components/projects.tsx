"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"

const categories = ["All", "AI / ML", "Data Engineering", "Bots & Automation", "Full Stack"] as const

export default function Projects() {
  const [active, setActive] = useState<string>("All")

  const projects = [
    {
      title: "BurnScan",
      description:
        "Cambodia fire activity explorer with MODIS and VIIRS hotspot maps, activity dashboards, calendars, and CSV exports.",
      tags: ["React", "Leaflet", "Data Visualization"],
      category: "Full Stack",
      codeLink: "https://github.com/BurnScan/BurnScan",
      liveLink: "https://burnscan.vercel.app/",
    },
    {
      title: "Lek AI",
      description: "Khmer handwritten digit recognition app deployed on Cloudflare Workers.",
      tags: ["TypeScript", "Machine Learning", "Khmer OCR", "Full Stack"],
      category: "Full Stack",
      codeLink: "https://github.com/kimhorP/lek-ai",
      liveLink: "https://lek-ai.phoeurnkimhor.workers.dev/",
    },
    {
      title: "BusWatch",
      description: "Telegram bot that monitors bus ticket availability and alerts before departures sell out.",
      tags: ["Python", "Telegram Bot", "Automation", "Scraping"],
      category: "Bots & Automation",
      codeLink: "https://github.com/kimhorP/buswatch",
      liveLink: "https://t.me/buswatch_bot",
    },
    {
      title: "Zepp Insights",
      description: "AI health analytics for Amazfit watch data.",
      tags: ["Python", "AI Agent", "Health Analytics"],
      category: "AI / ML",
      codeLink: "https://github.com/kimhorP/zepp-insights",
      liveLink: null,
    },
    {
      title: "Khmer Text Generation",
      description: "AI-powered Khmer text generation web app with LLM-backed API.",
      tags: ["TypeScript", "LLM", "NLP", "Full Stack"],
      category: "AI / ML",
      codeLink: "https://github.com/kimhorP/khmer-textgen-web",
      liveLink: null,
    },
    {
      title: "ABA Telegram ETL",
      description: "Telegram-to-PostgreSQL ETL for ABA KHQR payment notifications.",
      tags: ["Python", "ETL", "PostgreSQL", "Telegram"],
      category: "Data Engineering",
      codeLink: "https://github.com/kimhorP/aba-telegram-etl",
      liveLink: null,
    },
    {
      title: "Khmer Text Summarization",
      description: "Transformer-based automatic summarization of Khmer text.",
      tags: ["Python", "PyTorch", "NLP", "Transformers"],
      category: "AI / ML",
      codeLink: "https://github.com/kimhorP/khmer-text-summarization",
      liveLink: null,
    },
    {
      title: "Khmer Text Style Transfer",
      description: "LSTM seq2seq model turning everyday Khmer into formal Royal style.",
      tags: ["Python", "LSTM", "Seq2Seq", "NLP"],
      category: "AI / ML",
      codeLink: "https://github.com/kimhorP/khmer-text-style-transfer",
      liveLink: null,
    },
    {
      title: "ETL Superstore",
      description: "PostgreSQL + Pentaho ETL with Power BI sales dashboards.",
      tags: ["Pentaho", "Power BI", "ETL", "PostgreSQL"],
      category: "Data Engineering",
      codeLink: "https://github.com/kimhorP/etl-superstore",
      liveLink: null,
    },
    {
      title: "Cambodia Inflation Forecasting",
      description: "ARMA/ARIMA time series forecasting of Cambodia's inflation rate.",
      tags: ["Python", "ARIMA", "Time Series", "Statistics"],
      category: "AI / ML",
      codeLink: "https://github.com/kimhorP/cambodia-inflation-rate-forecasting",
      liveLink: null,
    },
  ]

  const visible = projects.filter((p) => active === "All" || p.category === active)

  return (
    <section id="projects" className="py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Projects</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A selection of my projects
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-12">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={active === category ? "default" : "outline"}
                onClick={() => setActive(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {visible.map((project, index) => (
              <div key={index} className="project-card">
                <Card className="overflow-hidden h-full flex flex-col">
                  <CardContent className="project-content flex-1 flex flex-col p-5">
                    <h3 className="text-lg font-bold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 flex-1">{project.description}</p>
                    <div className="project-tags mt-3">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-links mt-4">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={project.codeLink} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-1 h-4 w-4" /> Code
                        </Link>
                      </Button>
                      {project.liveLink && (
                        <Button size="sm" variant="outline" asChild>
                          <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-1 h-4 w-4" /> Live
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
