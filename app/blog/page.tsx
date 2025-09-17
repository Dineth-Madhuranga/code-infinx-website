import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react"

export default function BlogPage() {
  const featuredPost = {
    title: "The Future of Web Development: Trends to Watch in 2024",
    excerpt:
      "Explore the cutting-edge technologies and methodologies that are shaping the future of web development, from AI integration to advanced frameworks.",
    image: "/placeholder.svg?key=blog-featured",
    author: "Alex Rodriguez",
    date: "December 15, 2024",
    readTime: "8 min read",
    category: "Technology",
    slug: "future-web-development-2024",
  }

  const posts = [
    {
      title: "Building Scalable React Applications with Next.js 14",
      excerpt:
        "Learn how to leverage the latest features in Next.js 14 to build performant and scalable React applications.",
      image: "/placeholder.svg?key=blog1",
      author: "Sarah Chen",
      date: "December 12, 2024",
      readTime: "6 min read",
      category: "Development",
      slug: "scalable-react-nextjs-14",
    },
    {
      title: "UI/UX Design Principles for Modern Web Applications",
      excerpt:
        "Discover the essential design principles that create intuitive and engaging user experiences in today's digital landscape.",
      image: "/placeholder.svg?key=blog2",
      author: "Marcus Johnson",
      date: "December 10, 2024",
      readTime: "5 min read",
      category: "Design",
      slug: "ui-ux-design-principles",
    },
    {
      title: "Optimizing Website Performance: A Complete Guide",
      excerpt:
        "Comprehensive strategies to improve your website's loading speed, user experience, and search engine rankings.",
      image: "/placeholder.svg?key=blog3",
      author: "Emily Davis",
      date: "December 8, 2024",
      readTime: "7 min read",
      category: "Performance",
      slug: "website-performance-optimization",
    },
    {
      title: "The Rise of AI in Web Development",
      excerpt: "How artificial intelligence is revolutionizing the way we build, test, and maintain web applications.",
      image: "/placeholder.svg?key=blog4",
      author: "Alex Rodriguez",
      date: "December 5, 2024",
      readTime: "9 min read",
      category: "AI & Tech",
      slug: "ai-web-development",
    },
    {
      title: "Mobile-First Design: Best Practices for 2024",
      excerpt:
        "Essential strategies for creating responsive designs that prioritize mobile user experience without compromising desktop functionality.",
      image: "/placeholder.svg?key=blog5",
      author: "Sarah Chen",
      date: "December 3, 2024",
      readTime: "6 min read",
      category: "Mobile",
      slug: "mobile-first-design-2024",
    },
    {
      title: "Securing Your Web Applications: A Developer's Guide",
      excerpt:
        "Learn about the latest security threats and how to implement robust security measures in your web applications.",
      image: "/placeholder.svg?key=blog6",
      author: "Marcus Johnson",
      date: "December 1, 2024",
      readTime: "8 min read",
      category: "Security",
      slug: "web-application-security",
    },
  ]

  const categories = ["All", "Technology", "Development", "Design", "Performance", "AI & Tech", "Mobile", "Security"]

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
            Insights & Updates
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            Our <span className="text-teal-400">Blog</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto text-balance">
            Stay updated with the latest trends, insights, and best practices in web development and design
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="relative group bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 hover:border-teal-500/50 transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <Badge variant="outline" className="mb-4 border-teal-500/30 text-teal-400 w-fit">
                  Featured Post
                </Badge>

                <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-teal-400 transition-colors text-balance">
                  {featuredPost.title}
                </h2>

                <p className="text-gray-300 mb-6 leading-relaxed text-pretty">{featuredPost.excerpt}</p>

                <div className="flex items-center gap-6 mb-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime}
                  </div>
                </div>

                <Button className="bg-teal-500 hover:bg-teal-600 text-black font-medium w-fit">
                  Read Full Article
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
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

      {/* Blog Posts Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article
                key={index}
                className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 hover:border-teal-500/50 transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <Badge variant="outline" className="mb-3 border-teal-500/30 text-teal-400">
                    {post.category}
                  </Badge>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-teal-400 transition-colors text-balance">
                    {post.title}
                  </h3>

                  <p className="text-gray-300 mb-4 leading-relaxed text-pretty">{post.excerpt}</p>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-500/30 hover:border-teal-500 hover:bg-teal-500/10 w-full bg-transparent"
                  >
                    Read More
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-green-500/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Stay <span className="text-teal-400">Updated</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-balance">
            Subscribe to our newsletter and never miss the latest insights and updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-teal-500 focus:outline-none text-white"
            />
            <Button className="bg-teal-500 hover:bg-teal-600 text-black font-medium">Subscribe</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
