'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Logo } from '@/components/brand/logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Linkedin, Github, Facebook, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const columns = [
  {
    title: 'Academy',
    links: [
      { href: '/academy', label: 'DA8A Academy' },
      { href: '/courses', label: 'Courses' },
      { href: '/corporate-training', label: 'Corporate Training' },
      { href: '/projects', label: 'Student Projects' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/founder', label: 'Founder' },
      { href: '/research', label: 'Research Lab' },
      { href: '/careers', label: 'Careers' },
      { href: '/events', label: 'Events' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { href: '/ai-solutions', label: 'AI Solutions' },
      { href: '/ai-solutions', label: 'AI Automation' },
      { href: '/ai-solutions', label: 'Business Intelligence' },
      { href: '/ai-solutions', label: 'Custom Software' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
      { href: '/contact', label: 'Book Free Demo' },
      { href: '/contact', label: 'Certificate Verification' },
    ],
  },
];

const socials = [
  { Icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com', label: 'GitHub' },
  { Icon: Facebook, href: 'https://www.facebook.com', label: 'Facebook' },
  { Icon: Instagram, href: 'https://www.instagram.com', label: 'Instagram' },
  { Icon: Youtube, href: 'https://www.youtube.com', label: 'YouTube' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    const { error } = await supabase.from('newsletter_subscriptions').insert({ email, source: 'footer' });
    if (error && error.code !== '23505') {
      setStatus('error');
      return;
    }
    setStatus('done');
    setEmail('');
  };

  return (
    <footer className="relative border-t border-border bg-card/30">
      <div className="absolute inset-0 bg-grid opacity-20 mask-fade-b pointer-events-none" />
      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <Logo className="h-10 w-10" />
              <span className="font-heading font-bold text-xl">
                DA8A<span className="text-primary"> Labs</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-6">
              Pakistan&apos;s premium Artificial Intelligence, Data Science and Analytics
              technology company. We don&apos;t teach software — we build AI professionals
              through immersive, project-based learning.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href="mailto:da8alabsofficial@gmail.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Mail className="h-4 w-4 text-primary" /> da8alabsofficial@gmail.com
              </a>
              <a href="https://wa.me/923335834556" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone className="h-4 w-4 text-primary" /> +92 333 5834556
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Karachi, Pakistan
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="font-heading font-semibold text-sm mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading font-semibold text-sm mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get AI insights, course updates and career tips in your inbox.
            </p>
            {status === 'done' ? (
              <div className="flex items-center gap-2 text-sm text-success">
                <Check className="h-4 w-4" /> Subscribed! Check your inbox.
              </div>
            ) : (
              <form onSubmit={subscribe} className="flex gap-2">
                <Input type="email" placeholder="Your email" required value={email} onChange={(e) => setEmail(e.target.value)} className="bg-background/60" />
                <Button type="submit" size="icon" disabled={status === 'loading'} className="shrink-0">
                  {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>
            )}
            {status === 'error' && <p className="text-xs text-destructive mt-1">Something went wrong. Try again.</p>}
            <div className="flex gap-2 mt-6">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-9 w-9 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DA8A Labs. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <Link href="/about" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="/about" className="hover:text-foreground">Terms of Service</Link>
            <Link href="/contact" className="hover:text-foreground">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
