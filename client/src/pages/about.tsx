import { Section } from "@/components/ui/Section";
import { Separator } from "@/components/ui/separator";
import heroImg from "@assets/generated_images/hero_background_of_diverse_volunteers_in_sunlight.png"; // Reusing for header

export default function About() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <div className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImg} alt="Background" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Who We Are</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            Rooted in compassion, driven by purpose. Learn about the journey that brought us here.
          </p>
        </div>
      </div>

      <Section>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">Our History</h2>
            <p>
              Founded in 2010, Proverbs began as a small community initiative in a living room, born from a desire to address the growing gap in local food security. What started as a weekend meal drive quickly revealed a deeper need for comprehensive support systems in our neighborhood.
            </p>
            <p>
              Over the last decade, we have expanded from a single food pantry to a multi-faceted organization offering education, housing support, and mentorship. Our growth has been fueled by the unwavering support of our volunteers and the resilience of the families we serve.
            </p>
            <p>
              Today, Proverbs stands as a beacon of hope, impacting over 50,000 lives annually across three major cities. We remain committed to our founding principle: that every person deserves dignity, opportunity, and a helping hand.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
              {/* Placeholder for history image */}
              <img 
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=800&auto=format&fit=crop" 
                alt="History archive" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-secondary p-8 rounded-xl shadow-xl max-w-xs hidden md:block">
              <p className="font-serif text-2xl font-bold text-primary">"Small acts, when multiplied by millions of people, can transform the world."</p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-border/50">
              <h3 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4">Our Vision</h3>
              <p className="font-serif text-3xl font-bold text-primary mb-6">
                A world where every individual has the resources to build a life of dignity and purpose.
              </p>
              <p className="text-muted-foreground">
                We envision communities that are self-sustaining, where education is accessible to all, and where no one goes to bed hungry. We see a future defined not by scarcity, but by shared abundance and mutual support.
              </p>
            </div>

            <div className="bg-primary text-white p-10 rounded-2xl shadow-xl">
              <h3 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4">Our Mission</h3>
              <p className="font-serif text-3xl font-bold text-white mb-6">
                To empower underserved communities through holistic support systems.
              </p>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-start gap-3">
                  <span className="text-secondary text-xl">•</span>
                  Provide immediate relief through food and housing security.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary text-xl">•</span>
                  Foster long-term growth through education and mentorship.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary text-xl">•</span>
                  Build resilient networks of community support.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
