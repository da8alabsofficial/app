'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import { ArrowRight, LayoutDashboard, HeartPulse, ShoppingCart, UserMinus, Sparkles, ShieldAlert, Users, MessageSquare, LineChart, Eye, Star } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, HeartPulse, ShoppingCart, UserMinus, Sparkles, ShieldAlert, Users, MessageSquare, LineChart, Eye,
};

const categories = ['All', 'Business Intelligence', 'Healthcare', 'Retail', 'Machine Learning', 'NLP', 'Forecasting', 'Computer Vision', 'People Analytics'];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title={<>Real projects. <span className="gradient-text">Real impact.</span></>}
        description="A premium portfolio of AI, BI, and data science projects — built by our team and our students. Every project solves a real business problem."
      >
        <Button asChild size="lg" className="shadow-glow">
          <Link href="/contact">Start Your Project <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </PageHero>

      <Section>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'glass text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => {
            const Icon = iconMap[p.icon] ?? LayoutDashboard;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-muted/40 text-xs text-muted-foreground">{p.category}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">{t}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto text-center glass-strong rounded-3xl p-10">
          <Star className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-balance">
            Want a project like this for your business?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our team and students build real solutions for real organizations. Let&apos;s build yours.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/ai-solutions">Explore AI Solutions <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
