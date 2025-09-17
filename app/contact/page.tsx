import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowUpRight, Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: "hello@codeinfinx.com",
      description: "Send us an email anytime",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 6pm",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Office",
      details: "123 Innovation Drive, Tech City, TC 12345",
      description: "Come say hello at our HQ",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Response Time",
      details: "Within 24 hours",
      description: "We'll get back to you quickly",
    },
  ]

  const services = [
    "Web Development",
    "UI/UX Design",
    "Mobile Development",
    "E-Commerce Solutions",
    "Backend Development",
    "DevOps & Security",
    "Consulting",
    "Other",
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
            Get In Touch
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            Contact <span className="text-teal-400">Us</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto text-balance">
            Ready to start your next project? Let's discuss how we can help bring your vision to life
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
              <h2 className="text-3xl font-bold mb-6">
                Start Your <span className="text-teal-400">Project</span>
              </h2>
              <p className="text-gray-300 mb-8">
                Fill out the form below and we'll get back to you within 24 hours to discuss your project requirements.
              </p>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                      First Name *
                    </label>
                    <Input
                      id="firstName"
                      type="text"
                      required
                      className="bg-gray-800 border-gray-700 focus:border-teal-500 focus:ring-teal-500"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                      Last Name *
                    </label>
                    <Input
                      id="lastName"
                      type="text"
                      required
                      className="bg-gray-800 border-gray-700 focus:border-teal-500 focus:ring-teal-500"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    className="bg-gray-800 border-gray-700 focus:border-teal-500 focus:ring-teal-500"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company
                  </label>
                  <Input
                    id="company"
                    type="text"
                    className="bg-gray-800 border-gray-700 focus:border-teal-500 focus:ring-teal-500"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    required
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:border-teal-500 focus:ring-teal-500 text-white"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium mb-2">
                    Project Budget
                  </label>
                  <select
                    id="budget"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:border-teal-500 focus:ring-teal-500 text-white"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-5k">Under $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k-plus">$50,000+</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-sm font-medium mb-2">
                    Project Timeline
                  </label>
                  <select
                    id="timeline"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md focus:border-teal-500 focus:ring-teal-500 text-white"
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">ASAP</option>
                    <option value="1-month">Within 1 month</option>
                    <option value="2-3-months">2-3 months</option>
                    <option value="3-6-months">3-6 months</option>
                    <option value="6-plus-months">6+ months</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    id="message"
                    required
                    rows={6}
                    className="bg-gray-800 border-gray-700 focus:border-teal-500 focus:ring-teal-500"
                    placeholder="Tell us about your project, goals, and any specific requirements..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-teal-500 hover:bg-teal-600 text-black font-medium">
                  Send Message
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  Let's <span className="text-teal-400">Connect</span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  We're here to help you transform your ideas into exceptional digital experiences. Whether you have a
                  specific project in mind or just want to explore possibilities, we'd love to hear from you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-teal-500/50 transition-all duration-300"
                  >
                    <div className="text-teal-400 mb-4">{info.icon}</div>
                    <h3 className="font-semibold mb-2">{info.title}</h3>
                    <p className="text-teal-400 font-medium mb-1">{info.details}</p>
                    <p className="text-gray-400 text-sm">{info.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4">
                  Why Choose <span className="text-teal-400">Code Infinx?</span>
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-white">Expert Team:</strong>
                      <span className="text-gray-300"> Experienced developers and designers</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-white">Proven Process:</strong>
                      <span className="text-gray-300"> Structured approach to project delivery</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-white">Quality Focus:</strong>
                      <span className="text-gray-300"> High standards in code and design</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-white">Ongoing Support:</strong>
                      <span className="text-gray-300"> Continued partnership after launch</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-green-500/5" />

        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 border-teal-500/30 text-teal-400">
              FAQ
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Frequently Asked <span className="text-teal-400">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long does a typical project take?",
                answer:
                  "Project timelines vary based on complexity and scope. Simple websites typically take 2-4 weeks, while complex web applications can take 2-6 months. We'll provide a detailed timeline during our initial consultation.",
              },
              {
                question: "What's included in your web development services?",
                answer:
                  "Our services include custom design, responsive development, content management systems, SEO optimization, performance optimization, testing, deployment, and ongoing support.",
              },
              {
                question: "Do you provide ongoing maintenance and support?",
                answer:
                  "Yes, we offer various maintenance packages to keep your website secure, updated, and performing optimally. We also provide technical support and can help with future enhancements.",
              },
              {
                question: "Can you work with our existing brand guidelines?",
                answer:
                  "We can work within your existing brand guidelines and help extend them for digital applications. If you don't have guidelines, we can help create them as part of the project.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-teal-400">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
