import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react"

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email",
      value: "phoeurnkimhor@gmail.com",
      link: "mailto:phoeurnkimhor@gmail.com",
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Location",
      value: "Phnom Penh, Cambodia",
      link: "https://maps.google.com/?q=Phnom+Penh,Cambodia",
    },
    {
      icon: <Send className="h-6 w-6 text-primary" />,
      title: "Telegram",
      value: "t.me/kimhorP",
      link: "https://t.me/kimhorP",
    },
  ]

  return (
    <div className="w-full bg-muted/30">
      <section id="contact" className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="space-y-12">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get In Touch</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Have a project in mind or want to discuss opportunities?
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
              <div className="lg:col-span-2">
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col justify-center h-full space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold">Open for collaboration</h3>
                      <p className="text-muted-foreground">
                        Open to internships, research collaborations, and data-related freelance work. The fastest way to reach me is email — I usually reply within a day.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <Button asChild size="lg" className="rounded-full">
                        <a href="mailto:phoeurnkimhor@gmail.com">
                          <Mail className="mr-2 h-4 w-4" /> Email Me
                        </a>
                      </Button>
                      <Button variant="outline" size="lg" className="rounded-full" asChild>
                        <a href="https://github.com/kimhorP" target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" /> GitHub
                        </a>
                      </Button>
                      <Button variant="outline" size="lg" className="rounded-full" asChild>
                        <a href="https://www.linkedin.com/in/kimhor-phoeurn" target="_blank" rel="noopener noreferrer">
                          <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full mt-1">{info.icon}</div>
                      <div>
                        <h3 className="font-medium">{info.title}</h3>
                        <a
                          href={info.link}
                          className="text-muted-foreground hover:text-primary transition-colors"
                          target={info.title === "Location" ? "_blank" : undefined}
                          rel={info.title === "Location" ? "noopener noreferrer" : undefined}
                        >
                          {info.value}
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
