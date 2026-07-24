import type { Metadata } from 'next';
import Link from 'next/link';
import { Target, Eye, Sparkles, CheckCircle2, ArrowRight, Lightbulb, Shield, Award, BookOpen, TrendingUp, Users, Microscope } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { StatsBar } from '@/components/layout/stats-bar';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About DA8A Labs — Pakistan\'s Premium AI & Data Science Company',
  description: 'DA8A Labs is an Artificial Intelligence, Data Science and Analytics company dedicated to transforming students, professionals and organizations through practical education, AI innovation and real-world implementation.',
};

const coreValues = [
  { title: 'Innovation', desc: 'We push boundaries — applying the latest in AI to real problems.', icon: Lightbulb },
  { title: 'Integrity', desc: 'We do what we say. Transparent, honest, and accountable.', icon: Shield },
  { title: 'Excellence', desc: 'We hold ourselves to the highest standard in everything we build.', icon: Award },
  { title: 'Practical Learning', desc: 'Education that produces doers, not just certificate holders.', icon: BookOpen },
  { title: 'Industry Readiness', desc: 'Every graduate is prepared to deliver value from day one.', icon: TrendingUp },
  { title: 'Research', desc: 'We invest in applied research that solves real problems.', icon: Microscope },
  { title: 'Continuous Improvement', desc: 'We iterate relentlessly — on our curriculum and ourselves.', icon: Sparkles },
];

const divisions = [
  { title: 'Academy', desc: 'Project-based learning programs for students and professionals.', href: '/academy' },
  { title: 'Corporate Training', desc: 'Customized AI and BI training for organizations.', href: '/corporate-training' },
  { title: 'AI Solutions', desc: 'Custom AI, ML, and BI solutions for enterprises.', href: '/ai-solutions' },
  { title: 'Research Lab', desc: 'Applied research in ML, NLP, and computer vision.', href: '/research' },
  { title: 'Consulting', desc: 'AI strategy and data transformation consulting.', href: '/ai-solutions' },
  { title: 'Career Development', desc: 'Mentorship, placement, and career transformation.', href: '/careers' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DA8A Labs"
        title={<>Pakistan&apos;s premium <span className="gradient-text">AI & Data Science</span> technology company</>}
        description="DA8A Labs is an Artificial Intelligence, Data Science and Analytics company dedicated to transforming students, professionals and organizations through practical education, AI innovation and real-world implementation."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/founder">Meet the Founder <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="glass">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Our Mission"
              title="Empower future AI professionals"
              description="Empower future AI professionals through practical, project-driven learning and innovation."
            />
            <div className="mt-8 space-y-4">
              {['Practical, project-driven learning', 'Real-world implementation', 'Industry mentorship', 'Career transformation'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-strong rounded-3xl p-8 lg:p-10">
            <Target className="h-10 w-10 text-primary mb-4" />
            <h3 className="font-heading text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              Empower future AI professionals through practical, project-driven learning
              and innovation. We bridge the gap between academia and industry by building
              professionals who can deliver from day one.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="glass-strong rounded-3xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <Eye className="h-12 w-12 text-accent shrink-0" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-accent mb-3">
                Our Vision
              </div>
              <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-3">
                Build Pakistan&apos;s leading AI &amp; Data Technology ecosystem
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                By enabling <strong className="text-foreground">100,000 professionals</strong> with
                future-ready skills — creating a generation of AI talent that drives Pakistan&apos;s
                technology economy forward.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Core Values"
          title="What we stand for"
          description="The principles that guide every decision, every course, and every interaction."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreValues.map((v) => (
            <div key={v.title} className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors">
              <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <v.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="Our Divisions"
          title="One company, six divisions"
          description="An integrated ecosystem spanning education, solutions, research, and careers."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {divisions.map((d) => (
            <Link
              key={d.title}
              href={d.href}
              className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors group"
            >
              <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{d.title}</h3>
              <p className="text-sm text-muted-foreground">{d.desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <StatsBar stats={[
          { value: 500, suffix: '+', label: 'Professionals Trained' },
          { value: 50, suffix: '+', label: 'Corporate Clients' },
          { value: 850, suffix: '+', label: 'Projects Delivered' },
          { value: 100, suffix: 'K', label: 'Vision: Professionals to Enable' },
        ]} />
      </Section>

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto text-center">
          <Users className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-3xl font-bold mb-4 text-balance">
            We don&apos;t teach software. <span className="gradient-text">We build professionals.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Every section of our company focuses on one central message: bridging the gap
            between academia and industry through practical implementation, mentorship,
            innovation and real-world problem solving.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Start Your Journey <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
