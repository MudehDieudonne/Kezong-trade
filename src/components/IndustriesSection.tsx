import { ScrollReveal } from '@/components/ScrollReveal';
import { Building2, Stethoscope, Cog, Hammer } from 'lucide-react';

const industries = [
  {
    icon: Building2,
    title: 'Construction & Building Materials',
    description: 'Tiles, fittings, steel, cement accessories, and interior decoration materials sourced at scale.',
  },
  {
    icon: Stethoscope,
    title: 'Medical Equipment',
    description: 'Hospital furniture, diagnostic instruments, and medical consumables from certified manufacturers.',
  },
  {
    icon: Cog,
    title: 'Industrial Machinery',
    description: 'Manufacturing equipment, generators, pumps, and industrial hardware for commercial operations.',
  },
  {
    icon: Hammer,
    title: 'Hardware & Tools',
    description: 'Hand tools, power tools, fasteners, and general hardware for wholesale distribution.',
  },
];

export const IndustriesSection = () => {
  return (
    <section id="industries" className="section-padding bg-primary">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Industries</span>
            <h2 className="mt-3 text-primary-foreground text-balance">Sectors We Specialize In</h2>
            <p className="mt-4 text-primary-foreground/60 text-pretty">
              Deep expertise across industries that demand reliable supply chains and rigorous quality control.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {industries.map((industry, i) => (
            <ScrollReveal key={industry.title} delay={i * 100} animation="scale">
              <div className="rounded-lg border border-primary-foreground/10 p-8 hover:border-accent/40 transition-colors duration-200 group">
                <div className="w-12 h-12 rounded-lg bg-accent/15 flex items-center justify-center mb-5">
                  <industry.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-primary-foreground mb-2">{industry.title}</h3>
                <p className="text-primary-foreground/60 text-sm leading-relaxed">{industry.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
