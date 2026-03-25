import { ScrollReveal } from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle } from 'lucide-react';
import warehouseImg from '@/assets/warehouse.jpg';

export const CtaSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={warehouseImg} alt="Modern warehouse facility" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-primary-foreground text-balance">Ready to Source from China?</h2>
            <p className="mt-4 text-lg text-primary-foreground/70 text-pretty">
              Tell us what you need and get a detailed sourcing plan within 24 hours. No commitment, no fees until we start.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-amber-light font-semibold px-10 h-14 text-base active:scale-[0.97] transition-transform w-full sm:w-auto">
                  Get Your Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="https://wa.me/2348038840103" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-600 text-white hover:bg-green-700 font-semibold px-10 h-14 text-base active:scale-[0.97] transition-transform w-full sm:w-auto">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
