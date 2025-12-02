import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { stats, team, podcasts } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Play, Calendar, Clock } from "lucide-react";
import { HeroCarousel } from "@/components/ui/HeroCarousel";

// Images
import heroImg1 from "@assets/generated_images/hero_background_of_diverse_volunteers_in_sunlight.png";
import heroImg2 from "@assets/generated_images/hero_carousel_image_1_-_community_joy.png";
import heroImg3 from "@assets/generated_images/hero_carousel_image_2_-_education_focus.png";
import heroImg4 from "@assets/generated_images/hero_carousel_image_3_-_food_distribution.png";
import videoThumb from "@assets/generated_images/cinematic_video_thumbnail_of_founder_speaking.png";
import podcastThumb from "@assets/generated_images/abstract_podcast_cover_art.png";

const heroImages = [heroImg1, heroImg2, heroImg3, heroImg4];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <HeroCarousel images={heroImages} />

        <div className="container mx-auto px-4 relative z-10 text-center text-white max-w-5xl">
          <div className="mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
             <h2 className="text-secondary font-bold tracking-[0.2em] uppercase text-sm md:text-base">Proverbs 22:6</h2>
          </div>
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-8 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000 uppercase tracking-tight">
            Our Purpose Is<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white">To Heal.</span>
          </h1>
          <p className="text-lg md:text-2xl mb-10 text-white/90 font-light max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 leading-relaxed">
            Proverbs creates the positive momentum in a child's life that opens doors, allows healing and drives change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Link href="/get-involved">
              <Button size="lg" className="bg-secondary text-primary hover:bg-white hover:text-primary text-lg px-10 py-7 rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-secondary/20">
                Join the Movement
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="border-white/40 bg-white/5 backdrop-blur-md text-white hover:bg-white hover:text-primary text-lg px-10 py-7 rounded-full font-bold">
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

      {/* Vision & Video Section */}
      <Section className="bg-background py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left: Vision + Video */}
            <div className="lg:w-2/3 space-y-8">
              <div>
                <h3 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4">Our Vision</h3>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                  We want to create a world where children impacted by parental incarceration feel equipped to change the trajectory of their lives.
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Our founder, Cyril Prabhu, is a passionate advocate for this vision. He shares messages of hope through his "Be Encouraged" podcast and routinely meets with families to facilitate healing.
                </p>
              </div>

              {/* Video Placeholder */}
              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden group cursor-pointer shadow-2xl">
                <img src={videoThumb} alt="Video Thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-primary fill-primary" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <p className="font-bold text-lg">Behind the Scenes: Family Reunions</p>
                  <p className="text-sm opacity-80">2:24 • The power of connection</p>
                </div>
              </div>
            </div>

            {/* Right: Podcast List */}
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                <h3 className="font-serif text-2xl font-bold text-primary mb-2">Listen to Cyril's</h3>
                <h3 className="font-serif text-3xl font-bold text-secondary mb-8">"Be Encouraged"</h3>
                
                <div className="space-y-6">
                  {podcasts.slice(0, 3).map((podcast) => (
                    <Link key={podcast.id} href={`/podcast/${podcast.id}`} className="block group bg-white rounded-xl p-4 shadow-sm hover:shadow-md border border-border transition-all hover:-translate-y-1">
                      <div className="flex gap-4">
                        <img src={podcastThumb} alt="Cover" className="w-20 h-20 rounded-lg object-cover shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-secondary uppercase mb-1 tracking-wider">New Episode</p>
                          <h4 className="font-bold text-primary leading-tight group-hover:text-secondary transition-colors mb-2 line-clamp-2">
                            {podcast.title}
                          </h4>
                          <div className="flex items-center text-xs text-muted-foreground gap-2">
                             <span className="flex items-center gap-1 font-semibold text-primary group-hover:underline">Listen Now <ArrowRight className="w-3 h-3" /></span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-8">
                   <Link href="/podcast">
                    <Button className="w-full bg-secondary text-primary font-bold hover:bg-secondary/90 py-6">
                      View All Podcasts
                    </Button>
                   </Link>
                </div>
              </div>
            </div>
          </div>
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
