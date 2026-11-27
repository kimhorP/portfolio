import type { IconType } from "react-icons"
import {
  SiGnubash,
  SiDocker,
  SiGit,
  SiJupyter,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPlotly,
  SiPython,
  SiPytorch,
  SiR,
  SiScikitlearn,
  SiTensorflow,
} from "react-icons/si"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Skill = { name: string; icon?: IconType }

export default function SkillsContent() {
  const skillCategories: { category: string; skills: Skill[] }[] = [
    {
      category: "Languages",
      skills: [
        { name: "Python", icon: SiPython },
        { name: "SQL" },
        { name: "R", icon: SiR },
        { name: "Bash", icon: SiGnubash },
      ],
    },
    {
      category: "Machine Learning",
      skills: [
        { name: "Scikit-learn", icon: SiScikitlearn },
        { name: "TensorFlow", icon: SiTensorflow },
        { name: "PyTorch", icon: SiPytorch },
        { name: "LSTM" },
        { name: "Model Evaluation" },
      ],
    },
    {
      category: "Data Analysis",
      skills: [
        { name: "Pandas", icon: SiPandas },
        { name: "NumPy", icon: SiNumpy },
        { name: "Statistics" },
        { name: "Hypothesis Testing" },
        { name: "Feature Engineering" },
      ],
    },
    {
      category: "Time Series & Forecasting",
      skills: [
        { name: "ARIMA" },
        { name: "ARMA" },
        { name: "AR / MA Models" },
        { name: "Economic Forecasting" },
      ],
    },
    {
      category: "Visualization & BI",
      skills: [
        { name: "Power BI" },
        { name: "Matplotlib" },
        { name: "Seaborn" },
        { name: "Plotly", icon: SiPlotly },
        { name: "Dashboards" },
      ],
    },
    {
      category: "Data Engineering & Tools",
      skills: [
        { name: "ETL (Pentaho)" },
        { name: "MySQL", icon: SiMysql },
        { name: "Git", icon: SiGit },
        { name: "Docker", icon: SiDocker },
        { name: "Jupyter Notebook", icon: SiJupyter },
      ],
    },
  ]

  return (
    <div>
      <div className="space-y-4 text-center">
        <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl">Skills</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-card">
            <Card className="h-full border-t-4 border-t-primary">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => {
                    return (
                      <Badge key={i} variant="secondary" className="text-sm gap-1.5">
                        {skill.icon?.({ "aria-hidden": true, className: "h-3.5 w-3.5" })}
                        {skill.name}
                      </Badge>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
