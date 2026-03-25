import { ScrollReveal } from '@/components/ScrollReveal';
import { FileText, Search, ClipboardCheck, Truck } from 'lucide-react';

const steps = [
  {
    icon: FileText,
    step: '01',
    title: 'Submit Your Request',
    description: 'Tell us what you need — product specifications, quantities, and timeline. We respond within 24 hours.',
  },
  {
    icon: Search,
    step: '02',
    title: 'We Source & Negotiate',
    description: 'Our team identifies the best factories, negotiates pricing, and sends you verified samples for approval.',
  },
  {
    icon: ClipboardCheck,
    step: '03',
    title: 'Inspect & Manage Production',
    description: 'We monitor production on-site, conduct quality inspections, and keep you updated at every stage.',
  },
  {
    icon: Truck,
    step: '04',
    title: 'Ship to Your Door',
    description: 'Goods are warehoused, consolidated, and shipped globally with full customs clearance support.',
  },
];

export const ProcessSection = () => {
  return (
    <section id="process" className="section-padding bg-background">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">How It Works</span>
            <h2 className="mt-3 text-foreground text-balance">Four Steps to Your Shipment</h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              A proven process refined over two decades of serving international clients.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <ScrollReveal key={step.step} delay={i * 120} animation={i % 2 === 0 ? 'left' : 'right'}>
              <div className="flex gap-6 mb-12 last:mb-0 group">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border-2 border-accent bg-card flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors duration-200">
                    <step.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors duration-200" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px h-full bg-border mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-12 last:pb-0">
                  <span className="text-accent font-bold text-sm">Step {step.step}</span>
                  <h3 className="text-lg font-bold text-foreground mt-1">{step.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2 leading-relaxed max-w-md">{step.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
