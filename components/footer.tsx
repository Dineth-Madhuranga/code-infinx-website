import { ArrowRight } from "lucide-react"
import { FC } from 'react';

interface FooterLink {
  text: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

export { Footer }

const Footer: FC = () => {
  return (
    <footer className="bg-background relative overflow-hidden">
      <div className="flowing-bg">
        <div className="flowing-shape"></div>
        <div className="flowing-shape"></div>
        <div className="flowing-shape"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="text-center mb-16">
          <div className="text-sm text-muted-foreground mb-8 tracking-wider uppercase">AWARDS</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">5x</div>
              <div className="text-sm text-muted-foreground">Awards</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">3x</div>
              <div className="text-sm text-muted-foreground">Recognition</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </div>
            <div className="text-center md:col-span-1 col-span-2">
              <div className="text-2xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {/* About Us */}
          <div className="relative pr-6">
            <h3 className="font-semibold text-foreground mb-6 text-lg">About Us</h3>
            <div className="space-y-4">
              <div>
                <div className="text-muted-foreground text-sm mb-1">Email</div>
                <a
                  href="mailto:hello@codeinfinx.com"
                  className="text-foreground hover:text-accent transition-colors flex items-center gap-2"
                >
                  hello@codeinfinx.com
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
              <div>
                <div className="text-muted-foreground text-sm mb-1">Phone</div>
                <a
                  href="tel:+1234567890"
                  className="text-foreground hover:text-accent transition-colors flex items-center gap-2"
                >
                  +1 (234) 567-8900
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
              <div>
                <div className="text-muted-foreground text-sm mb-1">Address</div>
                <div className="text-foreground">
                  123 Innovation Drive,
                  <br />
                  Tech City, TC 12345
                </div>
              </div>
            </div>
          </div>

          
          {/* Links */}
          <div className="relative px-6">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[#E5E7EB]"></div>
            <h3 className="font-semibold text-foreground mb-6 text-lg">Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-muted-foreground hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-muted-foreground hover:text-accent transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a href="#process" className="text-muted-foreground hover:text-accent transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          
          {/* Social Media */}
          <div className="relative px-6">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[#E5E7EB]"></div>
            <h3 className="font-semibold text-foreground mb-6 text-lg">Social Media</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Dribbble
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="relative pl-6">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[#E5E7EB]"></div>
            <h3 className="font-semibold text-foreground mb-6 text-lg">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-gray-200 w-full my-8"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-2xl font-bold text-foreground">
            Code <span className="text-accent">Infinx</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2016 - 2025 All rights reserved. Code Infinx Ltd.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
