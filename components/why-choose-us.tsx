'use client';

const reasons = [
  { icon: '🎨', title: 'Modern UI Design', desc: 'Clean, professional designs that stand out' },
  { icon: '💰', title: 'Affordable Pricing', desc: 'Competitive rates without compromising quality' },
  { icon: '⚡', title: 'Fast Delivery', desc: 'Quick turnaround without cutting corners' },
  { icon: '📱', title: 'Mobile + SEO Optimized', desc: 'Fully responsive and search engine ready' },
  { icon: '🎯', title: 'Business Ready Features', desc: 'Built for your specific business needs' },
  { icon: '🤝', title: 'Transparent Support', desc: 'Clear communication throughout the project' },
  { icon: '🛠️', title: 'Long-term Maintenance', desc: 'Ongoing support and updates available' },
  { icon: '📈', title: 'Growth Focused', desc: 'Solutions designed to help you scale' },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose AiraaTech Solutions?</h2>
          <p className="text-lg text-muted-foreground mb-2">We are focused on giving real value to our clients.</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="group bg-background border border-primary/20 rounded-lg p-6 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{reason.icon}</div>
              <h3 className="font-bold text-lg mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground">{reason.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 p-6 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-xl font-semibold text-primary">
            💡 Our goal is simple: Build Your Brand Online & Help You Get More Customers.
          </p>
        </div>
      </div>
    </section>
  );
}
