import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"

export default function WorkPage() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Revolution",
      category: "Web Development",
      description:
        "Complete digital transformation for a luxury fashion brand with custom e-commerce platform, inventory management, and seamless checkout experience.",
      image: "/placeholder-r5xj8.png",
      tags: ["Next.js", "Stripe", "Tailwind CSS", "PostgreSQL"],
      year: "2024",
      link: "#",
    },
    {
      id: 2,
      title: "FinTech Dashboard",
      category: "UI/UX Design",
      description:
        "Modern financial dashboard with real-time analytics, portfolio tracking, and intuitive user experience for investment management platform.",
      image: "/placeholder-60rhl.png",
      tags: ["React", "D3.js", "TypeScript", "Figma"],
      year: "2024",
      link: "#",
    },
    {
      id: 3,
      title: "Healthcare Platform",
      category: "Full Stack",
      description:
        "Comprehensive healthcare management system with patient portals, appointment scheduling, and secure medical record management.",
      image: "/placeholder-r6x0y.png",
      tags: ["Vue.js", "Node.js", "MongoDB", "Socket.io"],
      year: "2023",
      link: "#",
    },
    {
      id: 4,
      title: "AI-Powered SaaS",
      category: "Web Development",
      description:
        "Intelligent automation platform leveraging machine learning for business process optimization and predictive analytics.",
      image: "/placeholder-c5cef.png",
      tags: ["Python", "TensorFlow", "React", "AWS"],
      year: "2023",
      link: "#",
    },
    {
      id: 5,
      title: "Mobile Banking App",
      category: "Mobile Development",
      description:
        "Secure and intuitive mobile banking application with biometric authentication, real-time transactions, and financial insights.",
      image: "/placeholder-alua0.png",
      tags: ["React Native", "Firebase", "Plaid API", "Biometrics"],
      year: "2023",
      link: "#",
    },
    {
      id: 6,
      title: "EdTech Learning Platform",
      category: "Full Stack",
      description:
        "Interactive learning management system with video streaming, progress tracking, and collaborative tools for online education.",
      image: "/placeholder-7ngsj.png",
      tags: ["Next.js", "Prisma", "WebRTC", "Stripe"],
      year: "2022",
      link: "#",
    },
  ]

  const categories = ["All", "Web Development", "UI/UX Design", "Full Stack", "Mobile Development"]

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-green-500/10" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <Badge variant="outline" className="mb-6 border-teal-500/30 text-teal-400">
            Our Portfolio
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            Our <span className="text-teal-400">Work</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto text-balance">
            Discover our latest projects and see how we transform ideas into exceptional digital experiences
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={
                  category === "All"
                    ? "bg-teal-500 hover:bg-teal-600 text-black font-medium"
                    : "border-gray-700 hover:border-teal-500 hover:text-teal-400"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 hover:border-teal-500/50 transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="border-teal-500/30 text-teal-400">
                      {project.category}
                    </Badge>
                    <span className="text-gray-400 text-sm">{project.year}</span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="group/btn border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 bg-transparent"
                  >
                    View Project
                    <ArrowUpRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-green-500/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Ready to Start Your <span className="text-teal-400">Project?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-balance">
            Let's collaborate and create something extraordinary together
          </p>
          <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-black font-medium">
            Start a Project
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
