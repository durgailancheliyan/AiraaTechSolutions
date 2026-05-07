'use client';

import { Globe, Smartphone, ShoppingCart, BarChart3, Megaphone, Zap } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    items: ['Business Websites', 'Portfolio Websites', 'Corporate Websites', 'Landing Pages', 'Responsive & SEO Friendly'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    items: ['Android Apps', 'Customer Apps', 'Business Utility Apps', 'Fast & Smooth UI Experience'],
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    items: ['Online Store Setup', 'Product Upload & Categories', 'Payment Gateway Integration', 'Order & Customer Management'],
  },
  {
    icon: BarChart3,
    title: 'Admin Dashboard',
    items: ['Admin Panel for Business', 'Data Management Screens', 'Reports & Analytics', 'Employee/Customer Management'],
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    items: ['Instagram Promotions', 'Business Branding Support', 'Lead Generation', 'Local Business Growth'],
  },
  {
    icon: Zap,
    title: 'Support & Maintenance',
    items: ['Domain & Hosting Setup', 'SSL Security', 'Website Updates', 'Bug Fixing & Optimization'],
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground mb-4">We provide complete digital solutions to support your business growth.</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="group relative bg-card border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="mb-4 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
