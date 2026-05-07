'use client';

export default function AboutSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">About AiraaTech Solutions</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              AiraaTech Solutions is your trusted Digital Growth Partner, providing professional Website Development, Mobile App Development, E-commerce Solutions, Admin Dashboards, and Digital Marketing services across Tamil Nadu.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We focus on delivering modern design, fast performance, and business-ready solutions that help brands grow online and reach more customers.
            </p>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-primary">What We Deliver</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold">✅</span>
                <span>Responsive (Mobile + Desktop Friendly)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✅</span>
                <span>User-friendly UI/UX</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✅</span>
                <span>Fast Loading Performance</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✅</span>
                <span>Secure and Scalable</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✅</span>
                <span>SEO-friendly Structure</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
