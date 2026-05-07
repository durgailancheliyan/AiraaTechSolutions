'use client';

const portfolioCategories = [
  'Shops & Small Businesses',
  'Restaurants & Food Delivery',
  'Tuition & Coaching Centres',
  'Real Estate & Service Companies',
  'Beauty Parlours & Salons',
  'Personal Portfolio & Freelancers',
  'Online E-commerce Stores',
];

export default function PortfolioSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Works</h2>
          <p className="text-lg text-muted-foreground mb-4">We build websites and apps for different business categories</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {portfolioCategories.map((category, idx) => (
            <div
              key={idx}
              className="group bg-background border border-primary/20 rounded-lg p-6 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">📁</span>
                <span className="font-semibold group-hover:text-primary transition-colors">{category}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-8 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-muted-foreground mb-4">Want to see our latest works? Email us and we will share portfolio demos with you.</p>
          <a
            href="mailto:airaatechsolutionchannel@gmail.com?subject=Portfolio%20Demo%20Request"
            className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
          >
            Request Portfolio Demo
          </a>
        </div>
      </div>
    </section>
  );
}
