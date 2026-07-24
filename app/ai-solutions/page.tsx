import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { aiSolutions } from '@/lib/data';
import { ArrowRight, Workflow, BrainCircuit, LayoutDashboard, TrendingUp, Database, LineChart, MessageSquare, Eye, Sparkles, Code2, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Solutions — Custom AI, ML & BI for Enterprises',
  description: 'DA8A Labs builds AI automation, machine learning, dashboard development, business intelligence, data engineering, predictive analytics, AI chatbots, computer vision, generative AI, and custom software solutions.',
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Workflow, BrainCircuit, LayoutDashboard, TrendingUp, Database, LineChart, MessageSquare, Eye, Sparkles, Code2,
};

const process = [
  { step: 'Discover', desc: 'Understand your business problem, data, and constraints.' },
  { step: 'Design', desc: 'Architect the right AI/ML/BI solution for your needs.' },
  { step: 'Develop', desc: 'Build, train, and integrate the solution into your systems.' },
  { step: 'Deploy', desc: 'Launch, monitor, and maintain for ongoing performance.' },
];

export default function AISolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title={<>AI solutions that <span className="gradient-text">deliver business value</span></>}
        description="From AI automation to predictive analytics, we design, build, and deploy custom AI, ML, and BI solutions tailored to your business."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="glass">
            <Link href="/projects">View Our Projects</Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="What We Build"
          title="Solutions across the AI & data stack"
          description="Whatever your data challenge, we have the expertise to solve it."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {aiSolutions.map((s) => {
            const Icon = iconMap[s.icon] ?? Sparkles;
            return (
              <div key={s.title} className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors group">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="Our Process"
          title="From problem to production"
          description="A proven approach that turns business problems into deployed AI solutions."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {process.map((p, i) => (
            <div key={p.step} className="glass rounded-2xl p-6 relative">
              <span className="absolute top-4 right-4 font-heading text-3xl font-bold text-muted/40">{i + 1}</span>
              <h3 className="font-heading font-semibold mb-2">{p.step}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Why DA8A Labs"
              title="Solutions built by practitioners"
              description="Our solutions team is made of working data scientists and engineers — not just consultants."
            />
            <div className="mt-8 space-y-4">
              {[
                'Built by working data scientists and ML engineers',
                'End-to-end delivery — from data pipeline to dashboard',
                'Production-grade, not just proof-of-concept',
                'Ongoing support and maintenance',
                'Transparent pricing and timelines',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-strong rounded-3xl p-8">
            <h3 className="font-heading text-xl font-bold mb-6">What you get</h3>
            <div className="space-y-4">
              {[
                'Custom AI/ML model trained on your data',
                'Integrated dashboard or API',
                'Documentation and handover',
                'Team training on the solution',
                '30-day post-launch support',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 glass rounded-xl p-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto glass-strong rounded-3xl p-10 text-center">
          <Sparkles className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-balance">
            Have a data problem? We can solve it.
          </h2>
          <p className="text-muted-foreground mb-8">
            Book a free consultation and let&apos;s discuss your AI goals.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
