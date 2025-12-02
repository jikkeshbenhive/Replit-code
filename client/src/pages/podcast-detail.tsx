import { Section } from "@/components/ui/Section";
import { podcasts } from "@/lib/data";
import { useRoute, Link } from "wouter";
import { Play, Clock, Calendar, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import podcastImg from "@assets/generated_images/abstract_podcast_cover_art.png";

export default function PodcastDetail() {
  const [match, params] = useRoute("/podcast/:id");
  const podcast = podcasts.find(p => p.id === params?.id);

  if (!podcast) return <div>Not Found</div>;

  return (
    <div className="pt-24 min-h-screen bg-background">
      <Section>
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/podcast">
            <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-secondary">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Episodes
            </Button>
          </Link>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-border">
            {/* Player Header Area */}
            <div className="bg-primary p-8 md:p-12 text-white relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                <img 
                  src={podcastImg} 
                  alt="Cover" 
                  className="w-48 h-48 rounded-xl shadow-lg object-cover border-4 border-white/10"
                />
                <div className="text-center md:text-left space-y-4">
                  <div className="flex items-center justify-center md:justify-start gap-4 text-white/60 text-sm">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {podcast.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {podcast.duration}</span>
                  </div>
                  <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight">{podcast.title}</h1>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
                    <Button className="bg-secondary text-primary hover:bg-white hover:text-primary rounded-full px-8 py-6 text-lg font-bold">
                      <Play className="mr-2 fill-current" /> Play Episode
                    </Button>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full">
                      <Share2 className="mr-2 w-4 h-4" /> Share
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 -mt-20 -mr-20 opacity-5">
                 <div className="w-96 h-96 border-[40px] border-white rounded-full" />
              </div>
            </div>

            {/* Mock Player Progress */}
            <div className="bg-primary/95 px-8 py-4 border-t border-white/10">
              <div className="flex items-center gap-4 text-xs font-mono text-white/60 mb-2">
                <span>00:00</span>
                <div className="h-1 bg-white/20 rounded-full flex-grow cursor-pointer group">
                   <div className="h-full w-[30%] bg-secondary rounded-full relative">
                     <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow" />
                   </div>
                </div>
                <span>{podcast.duration}</span>
              </div>
            </div>

            {/* Show Notes */}
            <div className="p-8 md:p-12">
              <h3 className="font-serif text-2xl font-bold text-primary mb-6">Episode Notes</h3>
              <div className="prose prose-lg text-muted-foreground max-w-none">
                <p className="text-xl leading-relaxed mb-8">{podcast.description}</p>
                <p>
                  In this episode, we dive deep into the stories that shape our community. We discuss the challenges, the triumphs, and the small moments of grace that often go unnoticed.
                </p>
                <h4 className="text-primary font-bold mt-8 mb-4">Key Topics Discussed:</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The impact of local community centers</li>
                  <li>Personal stories of overcoming adversity</li>
                  <li>How you can get involved today</li>
                  <li>Future plans for our outreach programs</li>
                </ul>
                <h4 className="text-primary font-bold mt-8 mb-4">Resources:</h4>
                <p>
                  Visit <a href="#" className="text-secondary hover:underline">our resources page</a> for more information on the topics discussed today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
