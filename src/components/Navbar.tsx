import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-card/95 backdrop-blur-sm shadow-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans' }}>K</span>
          </div>
          <div>
            <span className={`font-bold text-lg tracking-tight ${scrolled ? 'text-foreground' : 'text-primary-foreground'}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
              Kezong
            </span>
            <span className={`block text-[10px] uppercase tracking-widest -mt-1 ${scrolled ? 'text-muted-foreground' : 'text-primary-foreground/70'}`}>
              Trading
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                scrolled ? 'text-foreground' : 'text-primary-foreground/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+2348038840103" className={`flex items-center gap-2 text-sm ${scrolled ? 'text-muted-foreground' : 'text-primary-foreground/70'}`}>
            <Phone className="w-4 h-4" />
            +234 803 884 0103
          </a>
          <a href="#contact">
            <Button className="bg-accent text-accent-foreground hover:bg-amber-light font-semibold px-6 active:scale-[0.97] transition-transform">
              Get a Quote
            </Button>
          </a>
        </div>

        <button
          className={`lg:hidden p-2 ${scrolled ? 'text-foreground' : 'text-primary-foreground'}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-card border-b border-border">
          <nav className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-foreground py-2 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileOpen(false)}>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-amber-light font-semibold mt-2">
                Get a Quote
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
