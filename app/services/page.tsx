import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Code, Palette, Smartphone, Globe, Database, Shield } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Web Development",
      description:
        "Custom web applications built with cutting-edge technologies for optimal performance and scalability.",
      features: ["React & Next.js", "Node.js Backend", "Database Design", "API Integration"],
      price: "Starting at $5,000",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "UI/UX Design",
      description: "User-centered design solutions that create intuitive and engaging digital experiences.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      price: "Starting at $3,000",
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android platforms.",
      features: ["React Native", "iOS Development", "Android Development", "App Store Optimization"],
      price: "Starting at $8,000",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "E-Commerce Solutions",
      description: "Complete e-commerce platforms with payment integration and inventory management.",
      features: ["Shopify Development", "Custom E-commerce", "Payment Integration", "Inventory Management"],
      price: "Starting at $7,000",
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Backend Development",
      description: "Robust server-side solutions with scalable architecture and secure data management.",
      features: ["API Development", "Database Design", "Cloud Integration", "Performance Optimization"],
      price: "Starting at $4,000",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "DevOps & Security",
      description: "Comprehensive DevOps solutions with security best practices and automated deployments.",
      features: ["CI/CD Pipelines", "Cloud Deployment", "Security Audits", "Performance Monitoring"],
      price: "Starting at $6,000",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Discovery",
      description:
        "We start by understanding your business goals, target audience, and project requirements through detailed consultation.",
    },
    {
      step: "02",
      title: "Strategy",
      description:
        "Our team develops a comprehensive strategy and project roadmap tailored to your specific needs and objectives.",
    },
    {
      step: "03",
      title: "Design",
      description:
        "We create wireframes, prototypes, and visual designs that align with your brand and user experience goals.",
    },
    {
      step: "04",
      title: "Development",
      description:
        "Our developers bring the designs to life using the latest technologies and best practices for optimal performance.",
    },
    {
      step: "05",
      title: "Testing",
      description:
        "Rigorous testing ensures your solution works flawlessly across all devices and platforms before launch.",
    },
    {
      step: "06",
      title: "Launch",
      description: "We handle the deployment and provide ongoing support to ensure your project's continued success.",
    },
  ]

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
            What We Do
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            Our <span className="text-teal-400">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto text-balance">
            Comprehensive digital solutions tailored to transform your business and drive growth
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-teal-500/50 transition-all duration-500"
              >
                <div className="text-teal-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-teal-400 transition-colors">{service.title}</h3>

                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-400">
                      <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <span className="text-teal-400 font-semibold">{service.price}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 bg-transparent"
                  >
                    Learn More
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-green-500/5" />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 border-teal-500/30 text-teal-400">
              Our Process
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              How We <span className="text-teal-400">Work</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-balance">
              Our proven methodology ensures successful project delivery from concept to launch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative group">
                <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-teal-500/50 transition-all duration-500">
                  <div className="text-6xl font-bold text-teal-400/20 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-teal-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </div>

                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-teal-500 to-transparent" />
                )}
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
            Ready to Get <span className="text-teal-400">Started?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-balance">
            Let's discuss your project and create a solution that exceeds your expectations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-black font-medium">
              Start a Project
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 bg-transparent"
            >
              View Our Work
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
