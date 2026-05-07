'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do you provide domain and hosting?',
    answer: 'Yes, we provide complete domain & hosting setup as part of our service package.',
  },
  {
    question: 'Will the website be mobile-friendly?',
    answer: 'Yes, all our websites are responsive and optimized for both mobile and desktop devices.',
  },
  {
    question: 'Do you provide website maintenance?',
    answer: 'Yes, we offer monthly and annual maintenance plans to keep your website updated and secure.',
  },
  {
    question: 'Can you create an e-commerce website with payment?',
    answer: 'Yes, we integrate payment gateways and provide full e-commerce store setup with order management.',
  },
  {
    question: 'Do you provide WhatsApp integration?',
    answer: 'Yes, WhatsApp button and direct chat integration are available for your website.',
  },
  {
    question: 'What is your project timeline?',
    answer: 'Project timelines vary based on complexity. We discuss this during the requirement gathering phase.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Find answers to common questions about our services</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-background border border-primary/20 rounded-lg overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.06}s` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary/5 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-left">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === idx ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 py-4 bg-primary/5 border-t border-primary/20">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
