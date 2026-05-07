'use client';

import { ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '1',
    title: 'Requirement Discussion',
    description: 'We understand your business and your exact needs.',
  },
  {
    number: '2',
    title: 'Design & Planning',
    description: 'We create a clean modern layout suitable for your brand.',
  },
  {
    number: '3',
    title: 'Development',
    description: 'Website/App development with fast performance and responsive design.',
  },
  {
    number: '4',
    title: 'Testing & Launch',
    description: 'We test fully and deploy live with domain & hosting support.',
  },
  {
    number: '5',
    title: 'Support & Growth',
    description: 'We provide maintenance and marketing support to help you grow.',
  },
];

export default function WorkProcessSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Simple Work Process</h2>
          <p className="text-lg text-muted-foreground">How we transform your ideas into reality</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="space-y-6">
          {steps.map((step, idx) => (
            <div key={idx} className="group animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center font-bold text-lg text-primary-foreground group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div className="ml-8 h-8 border-l-2 border-primary/20 mt-2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
