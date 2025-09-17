import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Users, Target, Lightbulb, Heart, Zap, Globe } from "lucide-react"

export default function CulturePage() {
  const values = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation First",
      description:
        "We embrace cutting-edge technologies and creative solutions to solve complex challenges and push boundaries.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Collaborative Spirit",
      description:
        "We believe in the power of teamwork, open communication, and shared knowledge to achieve extraordinary results.",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Excellence Driven",
      description:
        "We maintain the highest standards in everything we do, from code quality to client relationships and project delivery.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Client-Centric",
      description:
        "Our clients' success is our success. We build lasting partnerships based on trust, transparency, and mutual growth.",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Agile Mindset",
      description: "We adapt quickly to change, iterate rapidly, and continuously improve our processes and solutions.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Impact",
      description: "We create digital solutions that make a positive impact on businesses and communities worldwide.",
    },
  ]

  const team = [
    {
      name: "Alex Rodriguez",
      role: "Founder & CEO",
      image: "/placeholder.svg?key=team1",
      bio: "Visionary leader with 15+ years in tech, passionate about building innovative solutions that transform businesses.",
    },
    {
      name: "Sarah Chen",
      role: "Head of Design",
      image: "/placeholder.svg?key=team2",
      bio: "Award-winning designer who creates intuitive user experiences that delight users and drive engagement.",
    },
    {
      name: "Marcus Johnson",
      role: "Lead Developer",
      image: "/placeholder.svg?key=team3",
      bio: "Full-stack expert specializing in scalable architectures and performance optimization for complex applications.",
    },
    {
      name: "Emily Davis",
      role: "Project Manager",
      image: "/placeholder.svg?key=team4",
      bio: "Agile methodology expert who ensures seamless project delivery and exceptional client communication.",
    },
  ]

  const stats = [
    { number: "50+", label: "Projects Delivered" },
    { number: "25+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "15+", label: "Team Members" },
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
            About Us
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            Our <span className="text-teal-400">Culture</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto text-balance">
            We're a passionate team of innovators, creators, and problem-solvers dedicated to crafting exceptional
            digital experiences
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-6 border-teal-500/30 text-teal-400">
                Our Mission
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Transforming Ideas Into <span className="text-teal-400">Digital Reality</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                At Code Infinx, we believe that great technology should be accessible, intuitive, and transformative.
                Our mission is to bridge the gap between complex technical solutions and real-world business needs,
                creating digital experiences that not only meet expectations but exceed them.
              </p>
              <Button className="bg-teal-500 hover:bg-teal-600 text-black font-medium">
                Join Our Team
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-teal-500/20 to-green-500/20 rounded-2xl p-8 border border-teal-500/30">
                <div className="grid grid-cols-2 gap-8 h-full">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">{stat.number}</div>
                      <div className="text-gray-300 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-green-500/5" />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 border-teal-500/30 text-teal-400">
              Our Values
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              What Drives <span className="text-teal-400">Us</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-balance">
              Our core values shape everything we do, from how we approach projects to how we treat our team and clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-teal-500/50 transition-all duration-500"
              >
                <div className="text-teal-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-teal-400 transition-colors">{value.title}</h3>

                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 border-teal-500/30 text-teal-400">
              Meet the Team
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              The People Behind <span className="text-teal-400">Code Infinx</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-balance">
              Our diverse team of experts brings together years of experience and a shared passion for innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-teal-400 transition-colors">{member.name}</h3>

                <p className="text-teal-400 mb-4 font-medium">{member.role}</p>

                <p className="text-gray-300 text-sm leading-relaxed">{member.bio}</p>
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
            Want to Join <span className="text-teal-400">Our Team?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-balance">
            We're always looking for talented individuals who share our passion for innovation and excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-black font-medium">
              View Open Positions
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 bg-transparent"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
