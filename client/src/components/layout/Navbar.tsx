import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  const isHome = location === "/";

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

  // Determine styles based on location and scroll state
  const isTransparent = isHome && !scrolled;
  
  // Text color: White if transparent (on hero), Primary (dark) if solid background
  const textColorClass = isTransparent ? "text-white" : "text-primary";
  const logoBgClass = isTransparent ? "bg-secondary" : "bg-primary";
  const logoIconClass = isTransparent ? "text-primary" : "text-secondary";
  const logoTextClass = isTransparent ? "text-white" : "text-primary";
  
  // Background: Transparent on home top, White/Glass on scroll or other pages
  const navBackgroundClass = isTransparent 
    ? "bg-transparent py-6" 
    : "bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-border/50";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
        navBackgroundClass
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className={cn("p-1.5 rounded-full group-hover:scale-110 transition-transform", logoBgClass)}>
            <Heart className={cn("w-5 h-5 fill-current", logoIconClass)} />
          </div>
          <span className={cn(
            "font-serif text-2xl font-bold tracking-tight transition-colors",
            logoTextClass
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
                "text-sm font-medium transition-colors relative group cursor-pointer hover:opacity-80",
                location === link.href ? "font-bold" : "",
                textColorClass,
                location === link.href && !isTransparent ? "text-secondary" : ""
              )}
            >
              {link.label}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 transition-all duration-300",
                location === link.href ? "w-full" : "w-0 group-hover:w-full",
                isTransparent ? "bg-secondary" : "bg-primary"
              )} />
            </Link>
          ))}
          <Link href="/get-involved">
            <Button 
              variant="default" 
              className={cn(
                "font-semibold transition-all hover:scale-105",
                isTransparent 
                  ? "bg-secondary text-primary hover:bg-white hover:text-primary" 
                  : "bg-primary text-white hover:bg-primary/90"
              )}
            >
              Get Involved
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("lg:hidden p-2", textColorClass)}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-[60px] bg-white border-t border-border p-6 lg:hidden transition-all duration-300 ease-in-out origin-top shadow-xl",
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
                "text-lg font-medium py-2 border-b border-border/50 transition-colors cursor-pointer text-primary",
                location === link.href ? "text-secondary font-bold" : "hover:text-secondary"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/get-involved">
            <Button className="w-full bg-secondary text-primary mt-4 font-bold">
              Get Involved
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
