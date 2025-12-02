import { Section } from "@/components/ui/Section";
import { galleryImages } from "@/lib/data";
import { useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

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
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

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
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {galleryImages.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
                onClick={() => setSelectedImage(item.id)}
              >
                <img 
                  src={images[item.imageKey]} 
                  alt={item.title} 
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                  <h3 className="font-serif text-2xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{item.title}</h3>
                  <span className="text-secondary uppercase tracking-wider text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-secondary transition-colors">
              <X className="w-8 h-8" />
            </button>
            
            {(() => {
              const img = galleryImages.find(i => i.id === selectedImage);
              if (!img) return null;
              return (
                <div className="max-w-5xl w-full max-h-[90vh] relative" onClick={e => e.stopPropagation()}>
                  <img 
                    src={images[img.imageKey]} 
                    alt={img.title} 
                    className="w-full h-full object-contain max-h-[80vh] rounded-lg shadow-2xl"
                  />
                  <div className="text-center mt-4 text-white">
                    <h3 className="font-serif text-2xl font-bold">{img.title}</h3>
                    <p className="text-white/60">{img.category}</p>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
