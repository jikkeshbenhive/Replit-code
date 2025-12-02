import { Section } from "@/components/ui/Section";
import { galleryImages } from "@/lib/data";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Images
import gardenImg from "@assets/generated_images/community_garden_planting.png";
import runImg from "@assets/generated_images/charity_run_event.png";
import foodDriveImg from "@assets/generated_images/food_drive_sorting.png";
import mentorshipImg from "@assets/generated_images/senior_mentorship_moment.png";
import heroImg from "@assets/generated_images/hero_background_of_diverse_volunteers_in_sunlight.png";
import eduImg from "@assets/generated_images/children_learning_in_classroom.png";

const images: Record<string, string> = {
  garden: gardenImg,
  run: runImg,
  food_drive: foodDriveImg,
  mentorship: mentorshipImg,
  hero: heroImg,
  education: eduImg,
};

export default function Gallery() {
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Extract unique categories (Albums)
  const categories = ["All", ...Array.from(new Set(galleryImages.map(img => img.category)))];

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageId === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImageId);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImageId(filteredImages[nextIndex].id);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageId === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImageId);
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImageId(filteredImages[prevIndex].id);
  };

  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Gallery</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Capturing moments of joy, service, and community connection.
          </p>
        </div>
      </div>

      <Section>
        <div className="container mx-auto px-4">
          {/* Album Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300",
                  selectedCategory === category
                    ? "bg-secondary text-primary shadow-lg scale-105"
                    : "bg-white border border-border text-muted-foreground hover:border-secondary hover:text-primary"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div 
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
          >
            <AnimatePresence>
              {filteredImages.map((item) => (
                <motion.div 
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
                  onClick={() => setSelectedImageId(item.id)}
                >
                  <img 
                    src={images[item.imageKey]} 
                    alt={item.title} 
                    className="w-full h-auto transition-transform duration-[1.5s] ease-out group-hover:scale-110" // Slow motion hover effect
                  />
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-4 text-center backdrop-blur-[2px]">
                    <h3 className="font-serif text-2xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</h3>
                    <span className="text-secondary uppercase tracking-wider text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{item.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImageId !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImageId(null)}
          >
            <button className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-50">
              <X className="w-10 h-10" />
            </button>

            {/* Navigation Buttons */}
            <button 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 transition-colors z-50 hidden md:block"
              onClick={handlePrev}
            >
              <ChevronLeft className="w-12 h-12" />
            </button>
            <button 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 transition-colors z-50 hidden md:block"
              onClick={handleNext}
            >
              <ChevronRight className="w-12 h-12" />
            </button>
            
            {(() => {
              const img = galleryImages.find(i => i.id === selectedImageId);
              if (!img) return null;
              return (
                <motion.div 
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-6xl w-full max-h-[90vh] relative flex flex-col items-center" 
                  onClick={e => e.stopPropagation()}
                >
                  <img 
                    src={images[img.imageKey]} 
                    alt={img.title} 
                    className="w-full h-full object-contain max-h-[80vh] rounded-lg shadow-2xl"
                  />
                  <div className="text-center mt-6 text-white max-w-2xl">
                    <h3 className="font-serif text-3xl font-bold mb-2 text-secondary">{img.title}</h3>
                    <p className="text-white/60 uppercase tracking-widest text-sm">{img.category}</p>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
