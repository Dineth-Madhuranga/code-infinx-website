import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <div className="flowing-bg">
        <div className="flowing-shape"></div>
        <div className="flowing-shape"></div>
        <div className="flowing-shape"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-5xl mx-auto animate-fade-in-up">
          <div className="text-accent font-medium text-lg mb-6 tracking-wide uppercase">WEB DEVELOPMENT & DESIGN</div>

          <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-8 text-balance leading-tight tracking-tight">
            Creative <span className="text-accent">Agency</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-3xl mx-auto leading-relaxed">
            Code Infinx crafts exceptional digital experiences that transform brands and captivate audiences. We're the
            strategic partner that brings your vision to life.
          </p>

          <div className="flex justify-center">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-12 py-6 text-lg group border border-accent/20"
            >
              Start a project
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
