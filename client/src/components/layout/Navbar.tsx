import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/programs", label: "What We Do" },
    { href: "/impact", label: "Impact" },
    { href: "/podcast", label: "Podcast" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        scrolled
          ? "bg-primary/95 backdrop-blur-md py-3 shadow-md"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-secondary p-1.5 rounded-full group-hover:scale-110 transition-transform">
            <Heart className="w-5 h-5 text-primary fill-primary" />
          </div>
          <span className={cn(
            "font-serif text-2xl font-bold tracking-tight transition-colors",
            scrolled ? "text-white" : "text-white"
          )}>
            Proverbs
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-secondary relative group cursor-pointer",
                location === link.href
                  ? "text-secondary"
                  : scrolled ? "text-white/90" : "text-white"
              )}
            >
              {link.label}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300",
                location === link.href ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
          <Link href="/get-involved">
            <Button 
              variant="default" 
              className="bg-secondary text-primary hover:bg-white hover:text-primary font-semibold"
            >
              Get Involved
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-[60px] bg-primary border-t border-white/10 p-6 lg:hidden transition-all duration-300 ease-in-out origin-top",
          isOpen
            ? "opacity-100 scale-y-100 translate-y-0"
            : "opacity-0 scale-y-95 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-lg font-medium py-2 border-b border-white/5 transition-colors cursor-pointer",
                location === link.href ? "text-secondary" : "text-white/80 hover:text-white"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/get-involved">
            <Button className="w-full bg-secondary text-primary mt-4">
              Get Involved
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
