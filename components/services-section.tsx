import { Code, Palette, ShoppingCart, Zap, Database, ArrowRight } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "We build responsive, fast, and secure websites that work across all devices.",
      link: "#"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful and intuitive designs that enhance user experience and drive engagement.",
      link: "#"
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce",
      description: "Complete e-commerce solutions to help you sell products and services online.",
      link: "#"
    },
    {
      icon: Zap,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      link: "#"
    },
    {
      icon: Database,
      title: "Cloud Services",
      description: "Scalable cloud solutions for your business needs.",
      link: "#"
    },
    {
      icon: Code,
      title: "SEO & Marketing",
      description: "Improve your online visibility and reach more customers.",
      link: "#"
    },
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of services to help your business grow online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative p-8 bg-white rounded-xl border border-gray-200 hover:border-accent transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <a 
                href={service.link} 
                className="inline-flex items-center text-accent font-medium group-hover:translate-x-1 transition-transform duration-300"
              >
                Learn more <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
