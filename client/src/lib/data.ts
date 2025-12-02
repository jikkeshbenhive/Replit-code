import { LucideIcon, Heart, Users, Home, BookOpen, Calendar, Mic, Camera, Mail, ArrowRight } from "lucide-react";

// Import assets
// Note: In a real app we'd have these imported properly, but for this mock data file 
// we will use string paths that will be resolved by the bundler or components.
// Ideally we import them in the components that use them to ensure bundler catches them.
// For now, I'll export the imports from here or just use the paths if they are in public.
// Since they are in attached_assets, we need to import them in the files that use them.
// I will define the data structure here and import the images in the pages.

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  imageKey: string; // key to map to actual import
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  date: string;
  duration: string;
  description: string;
  imageKey: string;
}

export interface Stat {
  value: string;
  label: string;
  description: string;
}

export const stats: Stat[] = [
  { value: "50K+", label: "Lives Impacted", description: "Across 3 major cities" },
  { value: "1.2M", label: "Meals Served", description: "To families in need" },
  { value: "120+", label: "Community Partners", description: "Working together" },
  { value: "95%", label: "Donation Efficiency", description: "Goes directly to programs" },
];

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    role: "Executive Director",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "David Chen",
    role: "Director of Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "3",
    name: "Amara Okafor",
    role: "Head of Outreach",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "4",
    name: "Marcus Rodriguez",
    role: "Volunteer Coordinator",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  },
];

export const programs: Program[] = [
  {
    id: "food-security",
    title: "Nourish & Sustain",
    description: "Providing fresh, healthy meals and nutrition education to families facing food insecurity.",
    icon: Heart,
    imageKey: "food",
  },
  {
    id: "education",
    title: "Bright Futures",
    description: "After-school tutoring, mentorship, and scholarship programs for underprivileged youth.",
    icon: BookOpen,
    imageKey: "education",
  },
  {
    id: "housing",
    title: "Safe Haven",
    description: "Transitional housing support and placement services for those experiencing homelessness.",
    icon: Home,
    imageKey: "housing",
  },
];

export const podcasts: PodcastEpisode[] = [
  {
    id: "1",
    title: "Finding Hope in Hardship",
    date: "Oct 12, 2023",
    duration: "45 min",
    description: "An inspiring conversation about resilience and the power of community support during difficult times.",
    imageKey: "podcast",
  },
  {
    id: "2",
    title: "The Joy of Giving",
    date: "Sep 28, 2023",
    duration: "32 min",
    description: "Exploring the psychological and emotional benefits of volunteering and charitable giving.",
    imageKey: "podcast",
  },
  {
    id: "3",
    title: "Community Stories: Maria's Journey",
    date: "Sep 15, 2023",
    duration: "50 min",
    description: "A first-hand account of how local programs helped one family get back on their feet.",
    imageKey: "podcast",
  },
  {
    id: "4",
    title: "Sustainable Impact",
    date: "Aug 30, 2023",
    duration: "38 min",
    description: "How we ensure our programs create long-term, lasting change rather than temporary fixes.",
    imageKey: "podcast",
  },
  {
    id: "5",
    title: "Youth Voices",
    date: "Aug 14, 2023",
    duration: "42 min",
    description: "Teenagers from our Bright Futures program share their dreams and perspectives.",
    imageKey: "podcast",
  },
];

export const galleryImages = [
  { id: 1, title: "Community Garden", category: "Environment", imageKey: "garden" },
  { id: 2, title: "Annual Charity Run", category: "Events", imageKey: "run" },
  { id: 3, title: "Food Drive Sorting", category: "Volunteers", imageKey: "food_drive" },
  { id: 4, title: "Mentorship Moments", category: "Education", imageKey: "mentorship" },
  { id: 5, title: "Winter Coat Drive", category: "Outreach", imageKey: "hero" }, // reusing hero for variety
  { id: 6, title: "Summer Camp", category: "Youth", imageKey: "education" }, // reusing education
];
