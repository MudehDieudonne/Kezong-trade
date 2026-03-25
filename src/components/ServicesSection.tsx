import { ScrollReveal } from '@/components/ScrollReveal';
import { Search, Package, ClipboardCheck, Ship, Wrench, HardHat } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'Product Sourcing',
    description: 'We identify the best manufacturers and negotiate competitive pricing for your products across China.',
  },
  {
    icon: Package,
    title: 'Specialized Procurement',
    description: 'Building materials, hardware, machinery, and medical equipment — sourced from verified factories.',
  },
  {
    icon: ClipboardCheck,
    title: 'Quality Inspection',
    description: 'On-site production monitoring and pre-shipment inspection to ensure every order meets your standards.',
  },
  {
    icon: Ship,
    title: 'Logistics & Shipping',
    description: 'Warehousing, customs clearance, and global shipping managed from our facilities in Yiwu and Guangzhou.',
  },
  {
    icon: Wrench,
    title: 'Factory Liaison',
    description: 'Direct factory negotiations, production follow-up, and supplier relationship management on your behalf.',
  },
  {
    icon: HardHat,
    title: 'Business Trip Support',
    description: 'Airport pickup, hotel booking, factory visits, and translation services for your China business trips.',
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-card">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">What We Do</span>
            <h2 className="mt-3 text-foreground text-balance">End-to-End Trade Services</h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              From finding the right factory to delivering goods at your door — we handle every step of the import process.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 80} animation="scale">
              <div className="bg-card p-8 md:p-10 group hover:bg-muted/50 transition-colors duration-200">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
