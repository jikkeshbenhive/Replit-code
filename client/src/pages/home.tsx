import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { stats, team } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroImg from "@assets/generated_images/hero_background_of_diverse_volunteers_in_sunlight.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax-like feel via fixed position or simple object-cover */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Diverse volunteers in sunlight" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white max-w-4xl">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Hope in Action.<br />
            <span className="text-secondary italic">Love in Motion.</span>
          </h1>
          <p className="text-lg md:text-2xl mb-10 text-white/90 font-light max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            We are dedicated to empowering communities, restoring dignity, and building a future where everyone has the opportunity to thrive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Link href="/get-involved">
              <Button size="lg" className="bg-secondary text-primary hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-full font-semibold transition-all hover:scale-105">
                Join the Movement
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="border-white text-primary hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-full font-semibold backdrop-blur-sm">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <ArrowRight className="rotate-90 w-6 h-6" />
        </div>
      </section>

      {/* Mission Statement */}
      <Section className="bg-background text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4">Our Mission</h2>
          <p className="font-serif text-3xl md:text-4xl leading-relaxed text-primary">
            "To bridge the gap between <span className="text-accent decoration-2 underline underline-offset-4">need and opportunity</span> by providing essential resources, education, and unwavering support to underserved communities."
          </p>
        </div>
      </Section>

      {/* Statistics - Dark Section */}
      <Section className="bg-primary text-white clip-path-slant py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors border border-white/10">
                <div className="text-5xl font-serif font-bold text-secondary mb-2">{stat.value}</div>
                <div className="text-xl font-semibold mb-2">{stat.label}</div>
                <div className="text-white/60 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team Showcase */}
      <Section className="bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals working tirelessly behind the scenes to bring our vision to life.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.id} className="group">
                <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-medium">Connect on LinkedIn</p>
                    </div>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-primary">{member.name}</h3>
                <p className="text-secondary font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-24 bg-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Ready to make a difference?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg">
            Whether you volunteer your time, donate resources, or simply spread the word, your contribution changes lives.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 py-6 rounded-full">
              Get in Touch <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
