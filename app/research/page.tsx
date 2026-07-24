import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { researchAreas } from '@/lib/data';
import { ArrowRight, BrainCircuit, MessageSquare, Eye, LineChart, Sparkles, HeartHandshake, Microscope, FlaskConical, BookOpen, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Research Lab — Applied AI, ML & NLP Research',
  description: 'DA8A Labs Research Lab conducts applied research in machine learning, NLP, computer vision, predictive analytics, generative AI, and AI for social impact — with real-world industry applications.',
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BrainCircuit, MessageSquare, Eye, LineChart, Sparkles, HeartHandshake,
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research Lab"
        title={<>Applied research with <span className="gradient-text">real-world impact</span></>}
        description="Our research lab bridges theory and practice — applying the latest in AI to real industry problems, datasets, and constraints."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Collaborate With Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Research Areas"
          title="Where we focus"
          description="Six research areas where we push the boundaries of what's practical."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {researchAreas.map((r) => {
            const Icon = iconMap[r.icon] ?? BrainCircuit;
            return (
              <div key={r.title} className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors">
                <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { icon: Microscope, title: 'Industry Partnerships', desc: 'We partner with organizations to apply research to real datasets and constraints.' },
            { icon: BookOpen, title: 'Publications & Papers', desc: 'Our team publishes applied research with practical, reproducible results.' },
            { icon: Users, title: 'Student Research', desc: 'We involve academy students in research projects — learning by doing.' },
          ].map((item) => (
            <div key={item.title} className="glass-strong rounded-2xl p-8">
              <item.icon className="h-10 w-10 text-accent mb-4" />
              <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <FlaskConical className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-3xl font-bold mb-4 text-balance">
            Research that ships — not just papers that sit.
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Every research project at DA8A Labs is measured by its real-world impact,
            not just its publication count.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Collaborate With Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
