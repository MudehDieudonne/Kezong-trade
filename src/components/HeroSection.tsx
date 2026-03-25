import heroImg from '@/assets/hero-logistics.jpg';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Calendar, Globe, MessageCircle, Info } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Logistics port at sunrise" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          <div className="animate-reveal-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium mb-6">
              <MapPin className="w-3.5 h-3.5" />
              Yiwu & Guangzhou, China
            </span>
          </div>

          <h1 className="animate-reveal-up delay-100 text-primary-foreground text-balance">
            Source Smarter.<br />Ship Globally.
          </h1>

          <p className="animate-reveal-up delay-200 mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-xl text-pretty leading-relaxed">
            Kezong Trading connects your business directly to China's best manufacturers — with end-to-end sourcing, quality inspection, and logistics built in.
          </p>

          <div className="animate-reveal-up delay-300 flex flex-col sm:flex-row gap-4 mt-10">
            <a href="#contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-amber-light font-semibold px-10 h-14 text-base active:scale-[0.97] transition-transform w-full sm:w-auto">
                Start Sourcing
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <a href="#process">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-10 h-14 text-base active:scale-[0.97] transition-transform w-full sm:w-auto">
                See How It Works
                <Info className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <a href="https://wa.me/2348038840103" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-600 text-white hover:bg-green-700 font-semibold px-10 h-14 text-base active:scale-[0.97] transition-transform w-full sm:w-auto">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>

          {/* Trust stats */}
          <div className="animate-reveal-up delay-500 mt-16 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { icon: Calendar, label: 'Years Experience', value: '20+' },
              { icon: Globe, label: 'Countries Served', value: '35+' },
              { icon: MapPin, label: 'Offices in China', value: '2' },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <stat.icon className="w-5 h-5 text-accent mx-auto sm:mx-0 mb-1" />
                <div className="text-2xl font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-xs text-primary-foreground/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
