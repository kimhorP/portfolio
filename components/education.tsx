import { Card, CardContent } from "@/components/ui/card"
import { withBase } from "@/lib/utils"

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Education</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My academic background and qualifications
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-primary/10 p-6 flex items-center gap-4">
                  <div className="bg-primary/20 p-4 rounded-full">
                    <img src={withBase("/itc-logo.png")} alt="Institute of Technology of Cambodia" width={64} height={64} className="h-16 w-16 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Engineering Degree in Data Science</h3>
                    <p className="text-muted-foreground">Institute of Technology of Cambodia (Feb 2022 - Jul 2026)</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-muted-foreground">
                    The specialized years cover statistics, machine learning, NLP, time series, and data engineering, ending with a major project and final-year internship.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Machine Learning",
                      "Natural Language Processing",
                      "Time Series & Forecasting",
                      "Data Visualization",
                      "Statistical Models",
                      "Exploratory Data Analysis",
                      "Database Design & Administration",
                      "Cloud & Distributed Systems",
                      "Data Ethics & Privacy",
                      "Mathematical Modeling",
                      "Programming for Data Science",
                      "Final Year Internship",
                    ].map((course, index) => (
                      <span
                        key={index}
                        className="project-tag text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
