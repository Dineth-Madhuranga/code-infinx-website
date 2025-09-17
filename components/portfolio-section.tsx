import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

export function PortfolioSection() {
  const projects = [
    {
      title: "SaaS Dashboard Platform",
      description: "A comprehensive analytics dashboard for B2B SaaS companies with real-time data visualization.",
      image: "/modern-saas-dashboard.png",
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    },
    {
      title: "E-Commerce Marketplace",
      description: "Multi-vendor marketplace with advanced search, payment processing, and vendor management.",
      image: "/e-commerce-marketplace-interface.jpg",
      tags: ["Next.js", "Stripe", "MongoDB", "AWS"],
    },
    {
      title: "FinTech Mobile App",
      description: "Secure financial application with biometric authentication and real-time transactions.",
      image: "/fintech-mobile-app.png",
      tags: ["React Native", "Node.js", "Redis", "Docker"],
    },
  ]

  return (
    <section id="portfolio" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Featured work</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore our recent projects and see how we've helped businesses achieve their digital goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg bg-card border border-border hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-semibold text-card-foreground mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button variant="outline" className="group/btn bg-transparent">
                  View Project
                  <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
