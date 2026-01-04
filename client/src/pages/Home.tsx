import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Shield, TrendingUp, Heart, BookOpen, Users, Briefcase } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-trust.jpg" 
            alt="Modern financial office overlooking city" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
        </div>

        <div className="container relative z-10 text-white pt-20">
          <div className="max-w-2xl animate-in slide-in-from-bottom-10 duration-1000 fade-in">
            <div className="h-1 w-20 bg-accent mb-8" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Your Path to <br />
              <span className="text-accent">Financial Freedom</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 font-light leading-relaxed">
              Secure your future with comprehensive financial planning, protection strategies, and expert guidance tailored to your life goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/consultation">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 h-auto font-semibold rounded-sm">
                  Start Your Journey
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto rounded-sm bg-transparent">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Steps Section - Asymmetric Layout */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="md:w-1/3 sticky top-24">
              <span className="text-accent font-bold tracking-widest uppercase text-sm">Our Methodology</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
                6 Steps to <br />Financial Security
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Success begins with financial education. We guide you through a proven structured approach to build and protect your wealth.
              </p>
              <Button variant="link" className="text-primary p-0 h-auto font-semibold text-lg group">
                Learn more about our process <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: <BookOpen className="w-8 h-8 text-accent" />,
                  title: "Financial Literacy",
                  desc: "Understanding money is the first step. We empower you with knowledge to make informed choices."
                },
                {
                  icon: <Shield className="w-8 h-8 text-accent" />,
                  title: "Family Protection",
                  desc: "Protecting your hard-earned money and your most valuable assets through comprehensive coverage."
                },
                {
                  icon: <TrendingUp className="w-8 h-8 text-accent" />,
                  title: "Retirement Planning",
                  desc: "Diversified, tax-advantaged strategies to ensure you maintain your lifestyle in your golden years."
                },
                {
                  icon: <Heart className="w-8 h-8 text-accent" />,
                  title: "Life & Disability",
                  desc: "Safeguarding your income and medical needs against unforeseen life events."
                },
                {
                  icon: <Briefcase className="w-8 h-8 text-accent" />,
                  title: "Estate Planning",
                  desc: "Ensuring your legacy is preserved and passed on according to your wishes, not the government's."
                },
                {
                  icon: <Users className="w-8 h-8 text-accent" />,
                  title: "Needs Analysis",
                  desc: "Personalized solutions based on your specific short-term and long-term family goals."
                }
              ].map((step, index) => (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group">
                  <CardHeader>
                    <div className="mb-4 p-3 bg-primary/5 w-fit rounded-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {step.icon}
                    </div>
                    <CardTitle className="font-serif text-xl text-primary">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {step.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section - Retirement */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
              <img 
                src="/images/retirement-freedom.jpg" 
                alt="Couple enjoying retirement on beach" 
                className="rounded-sm shadow-2xl relative z-10 w-full"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-6 shadow-xl rounded-sm z-20 max-w-xs hidden md:block">
                <p className="font-serif text-lg italic text-primary">"The question isn't at what age I want to retire, it's at what income."</p>
                <div className="h-1 w-12 bg-accent mt-4" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <span className="text-accent font-bold tracking-widest uppercase text-sm">Future Planning</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
                Retire with Confidence
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Retirement isn't just about saving; it's about strategic distribution. We help you navigate market risks, taxes, and inflation to build a robust plan.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Tax-free retirement strategies",
                  "Risk management & diversification",
                  "Inflation protection",
                  "Income for life solutions"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary font-medium">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Plan Your Retirement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Join Team Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-bold tracking-widest uppercase text-sm">Career Opportunity</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6">
                Build Your Own <br />Business Agency
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                Join the biggest industry in the world. Whether you're looking for a plan B with a 10-hour commitment or a full-time career change, we offer free training, mentoring, and a path to financial independence.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-bold text-xl mb-1">No Capital</h4>
                  <p className="text-sm text-white/60">Start without franchise fees</p>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-bold text-xl mb-1">Mentorship</h4>
                  <p className="text-sm text-white/60">Free world-class training</p>
                </div>
              </div>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                Join Our Team
              </Button>
            </div>
            <div className="relative">
              <img 
                src="/images/team-collaboration.jpg" 
                alt="Team collaboration" 
                className="rounded-sm shadow-2xl border-4 border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Ready to Secure Your Financial Future?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Book a free immediate consultation with our licensed financial professionals. No obligation, just clarity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 h-auto">
              Book Free Consultation
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-10 py-6 h-auto">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
