import { Link } from "wouter";
import { Heart, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-secondary p-1.5 rounded-full">
                <Heart className="w-5 h-5 text-primary fill-primary" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">Proverbs</span>
            </Link>
            <p className="text-white/70 leading-relaxed">
              Empowering communities through compassion, education, and service. 
              Together, we build a future filled with hope and opportunity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-secondary">Discover</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-white/70 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/programs" className="text-white/70 hover:text-white transition-colors">Our Programs</Link></li>
              <li><Link href="/impact" className="text-white/70 hover:text-white transition-colors">Impact & Stories</Link></li>
              <li><Link href="/podcast" className="text-white/70 hover:text-white transition-colors">Podcast</Link></li>
              <li><Link href="/gallery" className="text-white/70 hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-secondary">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <span>123 Hope Street, Suite 400<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span>hello@proverbs.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Mock) */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-secondary">Stay Connected</h3>
            <p className="text-white/70 mb-4">Join our newsletter for inspiring stories and updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border border-white/20 rounded px-4 py-2 text-white placeholder:text-white/40 w-full focus:outline-none focus:border-secondary"
              />
              <button className="bg-secondary text-primary font-semibold px-4 py-2 rounded hover:bg-white transition-colors">
                Join
              </button>
            </div>
            <div className="flex gap-4 mt-8">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2024 Proverbs Non-Profit. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
