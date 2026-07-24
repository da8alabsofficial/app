import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Keyboard, Briefcase, FolderGit2, Rocket, Users, Trophy, CheckCircle2, GraduationCap, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'DA8A Academy — End-to-End Project-Based Learning',
  description: 'Our Academy is built on end-to-end project-based learning. Every student learns by solving real business problems through practical implementation. Education should transform careers, not just award certificates.',
};

const pillars = [
  { title: 'Learn Concepts', desc: 'Build a strong foundation with clear, practical explanations.', icon: BookOpen },
  { title: 'Hands-on Practice', desc: 'Apply concepts immediately through guided coding exercises.', icon: Keyboard },
  { title: 'Industry Projects', desc: 'Solve real business problems with corporate-level datasets.', icon: Briefcase },
  { title: 'Portfolio Development', desc: 'Build a GitHub portfolio that proves what you can do.', icon: FolderGit2 },
  { title: 'Deployment', desc: 'Deploy your projects as real, accessible web apps.', icon: Rocket },
  { title: 'Interview Preparation', desc: 'Mock interviews, ATS resume, and LinkedIn optimization.', icon: Users },
  { title: 'Career Success', desc: 'Land roles as analysts, scientists, and engineers.', icon: Trophy },
];

const features = [
  'Live Interactive Classes', 'Hands-on Labs', 'Real Industry Datasets', 'Code Reviews',
  'Capstone Projects', 'Business Case Studies', 'GitHub Portfolio', 'LinkedIn Optimization',
  'ATS Resume', 'Mock Interviews', 'Career Mentorship', 'Internship Guidance',
  'Freelancing Guidance', 'Lifetime Community', 'Certificate Verification', 'Career Coaching',
];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="DA8A Academy"
        title={<>End-to-end <span className="gradient-text">project-based learning</span></>}
        description="Our Academy is built on end-to-end project-based learning. Every student learns by solving real business problems through practical implementation. We believe education should transform careers, not just award certificates."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/courses">Explore Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="glass">
            <Link href="/contact">Book Free Demo</Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="max-w-3xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 lg:p-12 text-center">
            <GraduationCap className="h-12 w-12 text-primary mx-auto mb-6" />
            <p className="font-heading text-2xl lg:text-3xl font-bold leading-relaxed text-balance">
              &ldquo;We don&apos;t teach software. <span className="gradient-text">We build professionals.</span>
              Education should transform careers, not just award certificates.&rdquo;
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="The Learning Journey"
          title="From concept to career"
          description="Every learner follows a structured path designed to produce industry-ready professionals."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <div key={p.title} className="glass rounded-2xl p-6 relative hover:border-primary/40 transition-colors">
              <span className="absolute top-4 right-4 font-heading text-3xl font-bold text-muted/40">{i + 1}</span>
              <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <p.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Everything Included"
          title="What every learner gets"
          description="A complete, immersive experience — not just lectures. Here's everything included in every DA8A Academy program."
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={f} className="flex items-center gap-2.5 glass rounded-xl px-4 py-3">
              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
              <span className="text-sm font-medium">{f}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto text-center">
          <Sparkles className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-3xl font-bold mb-4 text-balance">
            Ready to transform your career?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Join the academy that builds professionals, not certificate holders.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/courses">Browse All Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
