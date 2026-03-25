import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = [
  {
    title: 'Services',
    links: ['Product Sourcing', 'Procurement', 'Quality Inspection', 'Logistics & Shipping', 'Factory Liaison', 'Business Trip Support'],
  },
  {
    title: 'Industries',
    links: ['Construction Materials', 'Medical Equipment', 'Industrial Machinery', 'Hardware & Tools'],
  },
  {
    title: 'Company',
    links: ['About Us', 'How It Works', 'Why Choose Us', 'Contact'],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-primary pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-base" style={{ fontFamily: 'Plus Jakarta Sans' }}>K</span>
              </div>
              <div>
                <span className="font-bold text-primary-foreground text-base" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  Kezong Trading
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed max-w-xs mb-6">
              Your trusted partner for professional sourcing, procurement, and logistics from China to the world.
            </p>
            <div className="space-y-2">
              {[
                { icon: Mail, text: 'kezongtradingltd@gmail.com' },
                { icon: Phone, text: '+234 803 884 0103' },
                { icon: MapPin, text: 'Guangzhou & Yiwu, China' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-primary-foreground/40 text-sm">
                  <item.icon className="w-4 h-4" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-primary-foreground font-semibold text-sm mb-4">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-primary-foreground/40 text-sm hover:text-accent transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/30 text-xs">
            © {new Date().getFullYear()} Kezong Trading International Co., Ltd. All rights reserved.
          </p>
          <p className="text-primary-foreground/30 text-xs">
            广州克重贸易国际有限公司
          </p>
        </div>
      </div>
    </footer>
  );
};
