import { Section } from "@/components/ui/Section";
import { podcasts } from "@/lib/data";
import { Play, Clock, Calendar } from "lucide-react";
import { Link } from "wouter";
import podcastImg from "@assets/generated_images/abstract_podcast_cover_art.png";

export default function Podcast() {
  return (
    <div className="pt-24 min-h-screen bg-background">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Be Encouraged</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Stories of resilience, faith, and the human spirit. Tune in to our weekly episodes.
          </p>
        </div>
      </div>

      <Section>
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid gap-6">
            {podcasts.map((podcast) => (
              <Link key={podcast.id} href={`/podcast/${podcast.id}`} className="group block bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-border hover:border-secondary cursor-pointer">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="relative w-full md:w-48 aspect-square rounded-xl overflow-hidden shrink-0">
                    <img 
                      src={podcastImg} 
                      alt="Podcast Cover" 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white rounded-full p-3 text-primary">
                        <Play className="w-6 h-6 fill-current ml-1" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-grow space-y-3 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {podcast.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {podcast.duration}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-primary group-hover:text-secondary transition-colors">
                      {podcast.title}
                    </h2>
                    <p className="text-muted-foreground line-clamp-2">
                      {podcast.description}
                    </p>
                    <div className="pt-2 text-secondary font-semibold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform inline-block">
                      Listen Now &rarr;
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
