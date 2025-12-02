import { Section } from "@/components/ui/Section";
import { programs } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

import foodImg from "@assets/generated_images/community_kitchen_food_service.png";
import eduImg from "@assets/generated_images/children_learning_in_classroom.png";
import houseImg from "@assets/generated_images/modern_affordable_housing_exterior.png";

const images: Record<string, string> = {
  food: foodImg,
  education: eduImg,
  housing: houseImg,
};

export default function Programs() {
  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Programs</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Strategic initiatives designed to create lasting change in the communities we serve.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 space-y-24">
        {programs.map((program, index) => {
          const isEven = index % 2 === 0;
          return (
            <Section key={program.id} className="py-0">
              <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                {/* Image Side */}
                <div className="w-full md:w-1/2 relative group">
                  <div className="absolute inset-0 bg-secondary translate-x-4 translate-y-4 rounded-2xl -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src={images[program.imageKey]} 
                      alt={program.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 space-y-6">
                  <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider text-sm">
                    <program.icon className="w-5 h-5" />
                    <span>Program 0{index + 1}</span>
                  </div>
                  <h2 className="font-serif text-4xl font-bold text-primary">{program.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {program.description}
                  </p>
                  <p className="text-muted-foreground">
                     Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <div className="pt-4">
                    <Link href="/get-involved">
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                        Support this Program <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Section>
          );
        })}
      </div>
    </div>
  );
}
