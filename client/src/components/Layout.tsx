import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, MapPin, Facebook, Linkedin, Instagram, Youtube } from "lucide-react";
import { useState, useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Blogs", href: "/blogs" },
    { name: "Events", href: "/events" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs md:text-sm hidden md:block">
        <div className="container flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={14} /> (555) 123-4567</span>
            <span className="flex items-center gap-2"><Mail size={14} /> info@sohumfinancial.com</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors"><Facebook size={14} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Linkedin size={14} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Instagram size={14} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Youtube size={14} /></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header 
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-border py-2" : "bg-background py-4"
        )}
      >
        <div className="container flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-none tracking-tight text-primary">SOHUM</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Financial Solutions</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span className={cn(
                  "text-sm font-medium transition-colors hover:text-accent cursor-pointer relative group",
                  location === link.href ? "text-primary font-semibold" : "text-muted-foreground"
                )}>
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full",
                    location === link.href ? "w-full" : ""
                  )} />
                </span>
              </Link>
            ))}
            <Link href="/consultation">
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                Request Consultation
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg animate-in slide-in-from-top-5">
            <div className="container py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span 
                    className="block py-2 text-base font-medium border-b border-border/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
              <Link href="/consultation">
                <Button className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90">
                  Request Consultation
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center text-accent-foreground font-serif font-bold text-lg">
                S
              </div>
              <span className="font-serif font-bold text-xl tracking-tight">SOHUM</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Empowering individuals and families to achieve financial freedom through education, strategic planning, and personalized solutions.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/about"><span className="hover:text-white transition-colors cursor-pointer">About Us</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Our Services</span></Link></li>
              <li><Link href="/blogs"><span className="hover:text-white transition-colors cursor-pointer">Financial Insights</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-white transition-colors cursor-pointer">Contact Us</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-accent">Services</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Family Protection</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Retirement Planning</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Life & Disability</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Estate Planning</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-accent">Contact</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-accent" />
                <span>123 Financial District Blvd,<br />Suite 400, New York, NY 10005</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <span>info@sohumfinancial.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>© 2026 Sohum Financial Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy"><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></Link>
            <Link href="/terms"><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></Link>
            <Link href="/disclaimer"><span className="hover:text-white transition-colors cursor-pointer">Disclaimer</span></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
