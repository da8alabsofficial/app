'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, ExternalLink, Linkedin, Github, Facebook, Instagram, Youtube, Music2, CheckCircle2, Calendar, AlertCircle, Loader2 } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/lib/supabase';

const socials = [
  { Icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com', label: 'GitHub' },
  { Icon: Facebook, href: 'https://www.facebook.com', label: 'Facebook' },
  { Icon: Instagram, href: 'https://www.instagram.com', label: 'Instagram' },
  { Icon: Youtube, href: 'https://www.youtube.com', label: 'YouTube' },
  { Icon: Music2, href: 'https://www.tiktok.com', label: 'TikTok' },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Courses', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: insertError } = await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      interest: form.interest,
      message: form.message,
    });
    setLoading(false);
    if (insertError) {
      setError('Something went wrong. Please try again or reach us on WhatsApp.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s build your <span className="gradient-text">AI future</span> together</>}
        description="Have a question about courses, corporate training, or AI solutions? Reach out — we usually respond within a few hours."
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div>
            <h2 className="font-heading text-2xl font-bold mb-6">Send us a message</h2>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-strong rounded-2xl p-8 text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold mb-2">Message sent!</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="glass">
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-6 lg:p-8 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                    <Input placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-background/60" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Email</label>
                    <Input type="email" placeholder="you@email.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-background/60" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Phone</label>
                    <Input placeholder="+92 3XX XXXXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-background/60" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Interest</label>
                    <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="w-full bg-background/60 rounded-lg px-3 h-10 text-sm border border-border focus:border-primary focus:outline-none">
                      <option>Courses</option>
                      <option>Corporate Training</option>
                      <option>AI Solutions</option>
                      <option>Book Free Demo Class</option>
                      <option>Careers</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea placeholder="Tell us how we can help..." required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-background/60 min-h-[120px]" />
                </div>
                {error && (
                  <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4 shrink-0" /> {error}
                  </div>
                )}
                <Button type="submit" size="lg" disabled={loading} className="w-full shadow-glow">
                  {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</> : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
                </Button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">Get in touch</h2>
              <div className="space-y-4">
                <a href="mailto:da8alabsofficial@gmail.com" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition-colors group">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium group-hover:text-primary transition-colors">da8alabsofficial@gmail.com</p>
                  </div>
                </a>
                <a href="https://wa.me/923335834556" target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-success/40 transition-colors group">
                  <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">WhatsApp</p>
                    <p className="font-medium group-hover:text-success transition-colors">+92 333 5834556</p>
                  </div>
                </a>
                <a href="https://rafay183.github.io" target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-accent/40 transition-colors group">
                  <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <ExternalLink className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Founder Portfolio</p>
                    <p className="font-medium group-hover:text-accent transition-colors">rafay183.github.io</p>
                  </div>
                </a>
                <div className="glass rounded-2xl p-5 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">Karachi, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action */}
            <div className="glass-strong rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="h-5 w-5 text-primary" />
                <h3 className="font-heading font-semibold">Book a Free Demo Class</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Experience a live class before you enroll. No commitment required.
              </p>
              <Button asChild className="w-full shadow-glow">
                <a href="https://wa.me/923335834556?text=I%20want%20to%20book%20a%20free%20demo%20class">
                  Book on WhatsApp <MessageCircle className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            {/* Socials */}
            <div>
              <p className="text-sm font-medium mb-3">Follow us</p>
              <div className="flex gap-2">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="h-10 w-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Map placeholder */}
      <section className="container mx-auto px-4 pb-20">
        <div className="glass-strong rounded-3xl h-80 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="text-center relative">
            <MapPin className="h-10 w-10 text-primary mx-auto mb-3" />
            <p className="font-heading text-xl font-bold">Karachi, Pakistan</p>
            <p className="text-sm text-muted-foreground mt-1">Google Maps integration ready</p>
          </div>
        </div>
      </section>
    </>
  );
}
