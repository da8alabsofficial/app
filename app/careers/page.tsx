import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { careerOpenings } from '@/lib/data';
import { ArrowRight, Briefcase, GraduationCap, Handshake, Users, CheckCircle2, Send, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers — Join DA8A Labs, Become an Instructor, Internships & Jobs',
  description: 'Join DA8A Labs. Become an instructor, apply for internships, explore jobs, connect with hiring partners, and discover student opportunities in AI and data science.',
};

const pathways = [
  { title: 'Become an Instructor', desc: 'Teach what you know. Mentor the next generation of AI professionals.', icon: GraduationCap, href: '/contact' },
  { title: 'Internships', desc: 'Gain real experience working on live AI and data projects.', icon: Briefcase, href: '/contact' },
  { title: 'Hiring Partners', desc: 'We connect our graduates with leading companies hiring data talent.', icon: Handshake, href: '/contact' },
  { title: 'Student Opportunities', desc: 'Current students can apply for teaching assistant and project roles.', icon: Users, href: '/contact' },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Build your career with <span className="gradient-text">DA8A Labs</span></>}
        description="Whether you want to teach, intern, work full-time, or hire our graduates — there's a path for you here."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Opportunities"
          title="Four ways to grow with us"
          description="From teaching to interning to hiring — find your path."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pathways.map((p) => (
            <Link key={p.title} href={p.href} className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors group">
              <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <p.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="Open Positions"
          title="Current openings"
          description="Join our team of educators, engineers, and researchers."
        />
        <div className="mt-14 max-w-4xl mx-auto space-y-4">
          {careerOpenings.map((job) => (
            <div key={job.title} className="glass-strong rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-primary/40 transition-colors group">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors">{job.title}</h3>
                  <span className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">{job.type}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{job.desc}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" /> {job.location}
                </p>
              </div>
              <Button asChild variant="outline" className="glass shrink-0">
                <Link href="/contact">Apply <Send className="ml-2 h-3.5 w-3.5" /></Link>
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Hiring Partners"
              title="Hire our graduates"
              description="Our graduates are project-ready professionals with real portfolios. Partner with us to access top AI and data talent."
            />
            <div className="mt-8 space-y-3">
              {['Pre-screened, portfolio-ready candidates', 'Direct access to our talent pool', 'No placement fees for partners', 'Ongoing support post-hire'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            <Button asChild className="mt-8 shadow-glow">
              <Link href="/contact">Become a Hiring Partner <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="glass-strong rounded-3xl p-8">
            <h3 className="font-heading text-xl font-bold mb-6">Why work with us?</h3>
            <div className="space-y-4">
              {[
                'Work on real AI and data projects',
                'Teach and mentor motivated learners',
                'Join a growing, mission-driven team',
                'Competitive compensation',
                'Flexible and remote-friendly roles',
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
    </>
  );
}
