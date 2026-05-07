'use client';

import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-background to-card flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-scale" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-scale" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in-up">
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-sm font-semibold text-primary">✨ Your Digital Growth Partner</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance mb-6">
          We Build Websites <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">&amp; Apps</span> That Grow Your Business
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
          We help startups, small businesses, and brands across Tamil Nadu grow online with modern websites, mobile apps, e-commerce solutions, admin dashboards, and digital marketing.
        </p>

        <div className="flex justify-center mb-8">
          <a href="mailto:airaatechsolutionchannel@gmail.com">
            <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
              <Mail className="w-5 h-5" />
              Get Started
            </Button>
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm sm:text-base text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">⚡</span> Fast
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">✨</span> Modern
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">📱</span> Mobile-Friendly
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">🎯</span> Business Ready
          </div>
        </div>
      </div>
    </section>
  );
}
