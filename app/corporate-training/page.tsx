import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { corporatePrograms, corporateIndustries } from '@/lib/data';
import { ArrowRight, CheckCircle2, Building2, HeartPulse, Radio, ShoppingCart, Factory, Landmark, Wrench, BrainCircuit, LayoutDashboard, Code2, TrendingUp, BarChart3 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Corporate Training — AI, BI & Data Science for Organizations',
  description: 'Customized corporate training in AI, Power BI, Python, Business Intelligence, and Executive Analytics. Specialized programs for banking, healthcare, telecom, retail, manufacturing, and government.',
};

const programIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BrainCircuit, LayoutDashboard, Code2, TrendingUp, BarChart3, Wrench,
};
const industryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark, HeartPulse, Radio, ShoppingCart, Factory, Building2,
};

const process = [
  { step: 'Discovery', desc: 'We assess your team\'s current skills and business goals.' },
  { step: 'Custom Design', desc: 'We design a curriculum tailored to your data and use cases.' },
  { step: 'Delivery', desc: 'Live, hands-on training delivered on-site or remote.' },
  { step: 'Follow-up', desc: 'Post-training support, project reviews, and resources.' },
];

export default function CorporateTrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Training"
        title={<>Upskill your team with <span className="gradient-text">customized AI training</span></>}
        description="Customized workshops in AI, Power BI, Python, Business Intelligence, and Executive Analytics — designed around your industry, your data, and your goals."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Request a Proposal <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="glass">
            <Link href="/contact">Book Consultation</Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Training Programs"
          title="Programs we deliver"
          description="From AI strategy to hands-on BI enablement — training that transforms teams."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {corporatePrograms.map((p) => {
            const Icon = programIcons[p.icon] ?? BrainCircuit;
            return (
              <div key={p.title} className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors">
                <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Tailored to your sector"
          description="We bring industry-specific datasets, case studies, and use cases to every training."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {corporateIndustries.map((ind) => {
            const Icon = industryIcons[ind.icon] ?? Building2;
            return (
              <div key={ind.name} className="glass rounded-2xl p-6 hover:border-accent/40 transition-colors">
                <div className="h-11 w-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{ind.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{ind.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="How It Works"
          title="Our training process"
          description="A proven, four-step approach that ensures training delivers real business impact."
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

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto glass-strong rounded-3xl p-10 text-center">
          <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-balance">
            Ready to transform your team?
          </h2>
          <p className="text-muted-foreground mb-8">
            Get a customized training proposal tailored to your organization&apos;s goals.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Request a Proposal <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
