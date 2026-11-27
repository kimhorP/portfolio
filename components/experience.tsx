import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Skills from "./skills-content"

export default function Experience() {
  const experiences = [
    {
      title: "Staff, Data & Analytics Unit",
      company: "FTB Bank",
      period: "Dec 2026 - Present",
      location: "Phnom Penh, Cambodia",
      achievements: [
        "Support data and analytics needs across the bank, from raw data extraction to reports teams can act on",
        "Build and maintain dashboards and recurring reports on financial and operational metrics",
        "Define metrics, data quality checks, and reusable queries so numbers stay consistent",
      ],
    },
    {
      title: "Staff, Financial Performance Management Unit",
      company: "FTB Bank",
      period: "Feb 2026 - Nov 2026",
      location: "Phnom Penh, Cambodia",
      achievements: [
        "Automated recurring financial reporting workflows with VBA, including deposit and Bakong transaction reporting, cutting processing time by up to 75%",
        "Developed an interactive Power BI dashboard to replace existing PowerPoint- and Excel-based financial reports",
        "Prepared management dashboards and monthly performance reporting, consolidating figures across branches and business lines",
        "Standardized reporting templates and tracked budget versus actual results for management review",
      ],
    },
    {
      title: "Research Assistant",
      company: "Cambodia Academy of Digital Technology",
      period: "Aug 2024 - Sep 2024",
      location: "Phnom Penh, Cambodia",
      achievements: [
        "Collected scene images containing Khmer text across Phnom Penh",
        "Annotated Khmer scene text word by word to build a labeled training dataset",
        "Applied YOLOv8 for scene text detection on the annotated Khmer dataset",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Experience</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Research and industry experience in data, analytics, and financial reporting
            </p>
          </div>

          <div className="space-y-8 mt-12">
            {experiences.map((experience, index) => (
              <div key={index} className="timeline-item">
                <Card className="border-l-4 border-l-primary transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{experience.title}</h3>
                        <p className="text-muted-foreground">{experience.company}</p>
                      </div>
                      <div className="mt-2 md:mt-0 flex flex-col md:items-end">
                        <Badge variant="outline" className="mb-1 md:mb-0">
                          {experience.period}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{experience.location}</span>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {experience.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start">
                          <span className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"></span>
                          <span className="text-sm text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Skills Section */}
          <div className="mt-20" id="skills">
            <Skills />
          </div>
        </div>
      </div>
    </section>
  )
}
