import { Section } from "@/components/ui/Section";
import { stats } from "@/lib/data";
import { Quote } from "lucide-react";

export default function Impact() {
  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Impact</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Transparency and results are at the core of what we do. Here is how your support translates into change.
          </p>
        </div>
      </div>

      {/* Key Stats Grid */}
      <Section>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-white shadow-lg border border-border">
                <div className="text-5xl font-serif font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-lg font-bold text-secondary mb-2 uppercase tracking-wider">{stat.label}</div>
                <div className="text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Visual Charts */}
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            {/* Chart 1: Funding Allocation */}
            <div className="bg-muted/30 p-8 rounded-2xl">
              <h3 className="font-serif text-2xl font-bold text-primary mb-8">Where Your Money Goes</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2 font-medium">
                    <span>Direct Program Support</span>
                    <span>85%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-[85%] rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2 font-medium">
                    <span>Administration</span>
                    <span>10%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[10%] rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2 font-medium">
                    <span>Fundraising</span>
                    <span>5%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[5%] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Chart 2: Growth Over Time (Simple Bar) */}
            <div className="bg-muted/30 p-8 rounded-2xl">
              <h3 className="font-serif text-2xl font-bold text-primary mb-8">Families Served (Annual)</h3>
              <div className="flex items-end justify-between h-48 gap-4">
                <div className="w-full bg-primary/20 rounded-t-lg h-[40%] relative group">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity font-bold">12k</div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-medium">2020</div>
                </div>
                <div className="w-full bg-primary/40 rounded-t-lg h-[55%] relative group">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity font-bold">25k</div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-medium">2021</div>
                </div>
                <div className="w-full bg-primary/60 rounded-t-lg h-[75%] relative group">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity font-bold">38k</div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-medium">2022</div>
                </div>
                <div className="w-full bg-secondary rounded-t-lg h-[95%] relative group shadow-[0_0_15px_rgba(230,184,92,0.4)]">
                   <div className="absolute -top-8 left-1/2 -translate-x-1/2 font-bold text-primary">50k+</div>
                   <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold text-primary">2023</div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">Stories of Hope</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "The mentorship program didn't just help me with school; it gave me the confidence to believe I could actually go to college. Now I'm the first in my family to attend university.", author: "Marcus, 19" },
              { text: "When I lost my job, I didn't know how I was going to feed my kids. Proverbs was there with not just food, but dignity and kindness. I'm forever grateful.", author: "Elena, Mother of 3" },
              { text: "Volunteering here has changed my perspective on life. Seeing the impact we can make together is the highlight of my week.", author: "Dr. James Wilson, Volunteer" }
            ].map((quote, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-border relative">
                <Quote className="w-10 h-10 text-secondary/30 absolute top-6 left-6 rotate-180" />
                <p className="text-lg text-muted-foreground italic mb-6 relative z-10 pt-4">"{quote.text}"</p>
                <p className="font-serif font-bold text-primary text-right">- {quote.author}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
