import { useState } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin, Send, ArrowRight, MessageCircle } from 'lucide-react';

export const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Contact</span>
            <h2 className="mt-3 text-foreground text-balance">Start Your Import Process</h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Share your requirements and our team will respond with a sourcing plan within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          <ScrollReveal animation="left" className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h3 className="text-foreground mb-4">Get in Touch</h3>
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: 'kezongtradingltd@gmail.com', href: 'mailto:kezongtradingltd@gmail.com' },
                    { icon: Phone, label: '+234 803 884 0103', href: 'tel:+2348038840103' },
                    { icon: MapPin, label: 'Guangzhou & Yiwu, China', href: '#' },
                  ].map((item) => (
                    <a key={item.label} href={item.href} className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors text-sm group">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                        <item.icon className="w-4 h-4 text-accent" />
                      </div>
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Warehouse Hours</strong><br />
                  Mon – Sat, 8:30 AM – 6:00 PM (CST)
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="right" className="lg:col-span-3">
            {submitted ? (
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-foreground mb-2">Request Received</h3>
                <p className="text-muted-foreground text-sm">We'll get back to you within 24 hours with a detailed sourcing plan.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Full Name" required className="h-12" />
                  <Input type="email" placeholder="Email Address" required className="h-12" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Company Name" className="h-12" />
                  <Input placeholder="Country" className="h-12" />
                </div>
                <textarea
                  placeholder="Describe the products you want to source, estimated quantities, and any special requirements..."
                  required
                  rows={5}
                  className="w-full rounded-md border border-input bg-background px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                />
                <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-amber-light font-semibold h-14 text-base active:scale-[0.97] transition-transform">
                  Send Inquiry
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <a href="https://wa.me/2348038840103" target="_blank" rel="noopener noreferrer" className="block">
                  <Button type="button" size="lg" className="w-full bg-green-600 text-white hover:bg-green-700 font-semibold h-14 text-base active:scale-[0.97] transition-transform">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Or Chat on WhatsApp
                  </Button>
                </a>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
