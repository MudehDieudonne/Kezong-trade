import { ScrollReveal } from '@/components/ScrollReveal';
import { Shield, MapPin, TrendingDown, Eye, Users, Clock } from 'lucide-react';

const reasons = [
  { icon: MapPin, title: 'On-Ground Presence', description: 'Offices in Yiwu and Guangzhou — the two largest wholesale and trade hubs in China.' },
  { icon: Shield, title: 'Verified Suppliers', description: 'Every factory is personally vetted. We only work with manufacturers we trust.' },
  { icon: TrendingDown, title: 'Cost Optimization', description: 'Direct factory pricing with no middlemen. We negotiate bulk rates on your behalf.' },
  { icon: Eye, title: 'Full Transparency', description: 'Real-time updates, photo documentation, and detailed reporting at every stage.' },
  { icon: Users, title: '20+ Years of Trust', description: 'Two decades of serving importers across Africa, Europe, and North America.' },
  { icon: Clock, title: 'End-to-End Service', description: 'From sourcing to shipping — one team manages your entire import process.' },
];

export const WhyUsSection = () => {
  return (
    <section id="why-us" className="section-padding bg-card">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Why Kezong</span>
            <h2 className="mt-3 text-foreground text-balance">Built for International Buyers</h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              We understand the challenges of importing from China. Our entire operation is designed to eliminate them.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <ScrollReveal key={reason.title} delay={i * 80}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                  <reason.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{reason.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
