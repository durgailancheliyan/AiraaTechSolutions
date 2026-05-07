'use client';

const testimonials = [
  {
    text: 'AiraaTech Solutions created a fast and beautiful website for my business. Very supportive team.',
    stars: 5,
  },
  {
    text: 'They completed my project on time and helped with hosting and updates.',
    stars: 5,
  },
  {
    text: 'Best service, affordable price, and professional work.',
    stars: 5,
  },
  {
    text: 'Great communication and excellent technical skills. Highly recommended!',
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">What Clients Say</h2>
          <p className="text-lg text-muted-foreground">Testimonials from our satisfied customers</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-card border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <span key={i} className="text-yellow-500">⭐</span>
                ))}
              </div>
              <p className="text-muted-foreground italic mb-3">"{testimonial.text}"</p>
              <p className="text-sm text-primary font-semibold">— Satisfied Client</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
