import { Search, Palette, Code, Rocket, RotateCcw } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      icon: Search,
      title: "Discovery",
      description:
        "We dive deep into your business goals, target audience, and technical requirements to create a solid foundation.",
    },
    {
      icon: Palette,
      title: "Design",
      description:
        "Our design team creates intuitive user experiences and stunning visual interfaces that align with your brand.",
    },
    {
      icon: Code,
      title: "Build",
      description:
        "We develop your product using cutting-edge technologies and best practices for performance and scalability.",
    },
    {
      icon: Rocket,
      title: "Launch",
      description:
        "We deploy your application with comprehensive testing, monitoring, and optimization for a smooth launch.",
    },
    {
      icon: RotateCcw,
      title: "Iterate",
      description: "Post-launch support and continuous improvements based on user feedback and analytics insights.",
    },
  ]

  return (
    <section id="process" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Our proven process</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            A systematic approach that ensures your project is delivered on time, on budget, and exceeds expectations.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-border"></div>

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6 lg:hidden">
                    <step.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0">{step.description}</p>
                </div>

                {/* Timeline node */}
                <div className="hidden lg:flex items-center justify-center w-16 h-16 bg-accent rounded-full border-4 border-background shadow-lg relative z-10">
                  <step.icon className="h-8 w-8 text-accent-foreground" />
                </div>

                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
