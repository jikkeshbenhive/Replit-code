import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { Heart, HandHeart, Megaphone } from "lucide-react";

export default function GetInvolved() {
  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Get Involved</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Change happens when we step up. Find the way that fits you best.
          </p>
        </div>
      </div>

      <Section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Donate */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-border hover:border-secondary transition-all hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Heart className="w-32 h-32 text-secondary" />
              </div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors text-secondary">
                  <Heart className="w-7 h-7 fill-current" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-primary mb-4">Donate</h2>
                <p className="text-muted-foreground mb-8 flex-grow">
                  Your financial contribution directly fuels our programs. Every dollar provides 3 meals or supports one hour of tutoring.
                </p>
                <Button className="w-full bg-primary text-white hover:bg-primary/90 py-6 text-lg">
                  Give Now
                </Button>
              </div>
            </div>

            {/* Volunteer */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-border hover:border-accent transition-all hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <HandHeart className="w-32 h-32 text-accent" />
              </div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                  <HandHeart className="w-7 h-7" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-primary mb-4">Volunteer</h2>
                <p className="text-muted-foreground mb-8 flex-grow">
                  Join our hands-on team. Whether it's packing food boxes, mentoring a student, or helping at events, your time is precious.
                </p>
                <Button className="w-full bg-accent text-white hover:bg-accent/90 py-6 text-lg">
                  Join the Team
                </Button>
              </div>
            </div>

            {/* Fundraise */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-border hover:border-secondary transition-all hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Megaphone className="w-32 h-32 text-secondary" />
              </div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors text-secondary">
                  <Megaphone className="w-7 h-7" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-primary mb-4">Advocate</h2>
                <p className="text-muted-foreground mb-8 flex-grow">
                  Start your own fundraiser or spread the word. Your voice has the power to amplify our mission and bring in new support.
                </p>
                <Button className="w-full bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white py-6 text-lg transition-colors">
                  Start a Campaign
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
