'use client';

import { MapPin, Mail, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground">We'd love to hear about your project</p>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="mb-12 animate-fade-in-up">
          <div className="bg-card border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 max-w-md">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2">Email</h3>
            <p className="text-muted-foreground mb-3">Send us your project details and inquiries</p>
            <a href="mailto:airaatechsolutionchannel@gmail.com" className="text-primary font-semibold hover:underline break-all">
              airaatechsolutionchannel@gmail.com
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-2xl font-bold mb-4">Location</h3>
            <div className="flex gap-3 mb-4">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="text-muted-foreground">Geetham Hostel, Velachery</p>
                <p className="text-muted-foreground">Tamil Nadu, India</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
            <a
              href="https://www.instagram.com/airaatechsolution"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              <Instagram className="w-5 h-5" />
              @airaatechsolution
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
