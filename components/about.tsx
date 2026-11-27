import { Card, CardContent } from "@/components/ui/card"
import { withBase } from "@/lib/utils"
import { Brain, Languages, LineChart, Sigma } from "lucide-react"

export default function About() {
  const features = [
    {
      icon: <Brain className="h-10 w-10 text-primary" />,
      title: "Machine Learning",
      description: "Building and evaluating predictive models with scikit-learn, TensorFlow, and PyTorch",
    },
    {
      icon: <Languages className="h-10 w-10 text-primary" />,
      title: "Natural Language Processing",
      description: "Deep learning for low-resource languages, including Khmer style transfer and summarization",
    },
    {
      icon: <LineChart className="h-10 w-10 text-primary" />,
      title: "Data Analysis & Visualization",
      description: "Turning raw datasets into clear stories with Pandas, Power BI, Plotly, and Matplotlib",
    },
    {
      icon: <Sigma className="h-10 w-10 text-primary" />,
      title: "Statistical Modeling",
      description: "Time series forecasting and statistical inference with ARIMA, ARMA, and regression models",
    },
  ]

  return (
    <div className="w-full bg-muted/30">
      <section id="about" className="py-20 w-full">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="space-y-12">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Data scientist and AI engineer focused on machine learning, statistical modeling, and turning data into decisions.
              </p>
            </div>

            <div className="mx-auto max-w-3xl text-center">
              <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
                Most of my experience comes from academic projects and personal initiatives: designing ETL pipelines,
                building interactive dashboards, training neural networks, forecasting economic indicators, and shipping
                full-stack ML apps. I care about clean, reproducible analysis and clear communication of results.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {[
                {
                  title: "Languages",
                  description: "Khmer (native), English (professional), French (DELF B1)",
                  images: [withBase("/certificates/languages-delf.jpg")],
                  alt: "DELF B1 French certificate",
                },
                {
                  title: "Award",
                  description: "Top 8 Finalist, Techno Innovation Cambodia Challenge 2024",
                  images: [withBase("/certificates/award-technovation.jpg")],
                  alt: "Technovation Cambodia Challenge 2024 award ceremony",
                },
                {
                  title: "Volunteering",
                  description: "Tech for Kids Academy, technical support and media setup",
                  images: [withBase("/certificates/volunteering-appreciation.jpg")],
                  alt: "Certificate of appreciation for volunteering at Technovation Cambodia",
                },
                {
                  title: "Hackathon",
                  description: "Participant, NASA Space Apps Challenge Phnom Penh (first local edition)",
                  images: [
                    withBase("/certificates/hackathon-team.jpg"),
                    withBase("/certificates/hackathon-nasa.jpg"),
                  ],
                  alt: "NASA Space Apps Challenge team photo and certificate",
                },
              ].map((item, index) => (
                <div key={index} className="animate-in">
                  <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/50">
                    <div
                      className={`grid gap-1 bg-muted/40 p-2 ${
                        item.images.length > 1 ? "grid-cols-2 items-center" : "grid-cols-1 justify-items-center"
                      }`}
                    >
                      {item.images.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={item.alt}
                          className={
                            item.images.length > 1
                              ? "h-24 w-full rounded-md object-cover"
                              : "w-full max-w-[180px] rounded-md object-cover"
                          }
                        />
                      ))}
                    </div>
                    <CardContent className="p-6 text-center space-y-2">
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {features.map((feature, index) => (
                <div key={index} className="animate-in">
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                      <div className="p-2 rounded-full bg-primary/10">{feature.icon}</div>
                      <h3 className="text-xl font-bold">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
