import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section, SectionHeader } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { GraduationCap, Briefcase, Award, Users, Mic, BookOpen, Lightbulb, Heart, Quote, ExternalLink, ArrowRight, Brain, BarChart3, Code2, Database, Cpu, LineChart, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Muhammad Rafay Shaikh — Founder & CEO, DA8A Labs',
  description: 'Meet Muhammad Rafay Shaikh, Founder & CEO of DA8A Labs. Data Scientist, AI & Business Intelligence Specialist, Corporate Trainer, University Educator, IEEE Leader, and Technology Strategist.',
};

<PageHero
  eyebrow="The Founder"
  title={<>Muhammad Rafay <span className="gradient-text">Shaikh</span></>}
  description="Founder & CEO, DA8A Labs. ..."
  videoSrc="/videos/founder-banner.mp4"
  videoOpacity={20}
>

const expertise = [
  { label: 'Artificial Intelligence', icon: Brain },
  { label: 'Machine Learning', icon: Cpu },
  { label: 'Business Intelligence', icon: BarChart3 },
  { label: 'Data Science', icon: LineChart },
  { label: 'Power BI', icon: BarChart3 },
  { label: 'Python', icon: Code2 },
  { label: 'SQL', icon: Database },
  { label: 'Research', icon: Lightbulb },
];

const timeline = [
  { year: 'Present', title: 'Founder & CEO, DA8A Labs', desc: 'Building Pakistan\'s premium AI & Data Science technology company — academy, corporate training, AI solutions, research, and career development.', icon: Briefcase },
  { year: 'Present', title: 'University Lecturer & Educator', desc: 'Teaching data science, AI, and business intelligence at the university level. Mentoring the next generation of professionals.', icon: GraduationCap },
  { year: 'Present', title: 'Corporate Trainer', desc: 'Delivering corporate training in AI, Power BI, Python, and BI for organizations across banking, telecom, and retail.', icon: Briefcase },
  { year: 'Ongoing', title: 'IEEE Leadership', desc: 'Active IEEE leader driving technology community initiatives, events, and professional development.', icon: Shield },
  { year: 'Ongoing', title: 'Data Scientist & BI Specialist', desc: 'Applied data science and business intelligence work — building dashboards, ML models, and analytics solutions for industry.', icon: BarChart3 },
  { year: 'Ongoing', title: 'Researcher', desc: 'Applied research in machine learning, NLP, and data analytics with real-world industry applications.', icon: Lightbulb },
  { year: 'Ongoing', title: 'Mentor & Career Guide', desc: 'Mentoring students and professionals through career transitions into AI and data roles.', icon: Users },
  { year: 'Ongoing', title: 'Curriculum Developer', desc: 'Designing industry-aligned curricula that bridge academia and real-world skills.', icon: BookOpen },
];

const sections = [
  { title: 'Professional Journey', desc: 'From data science practitioner to founder — a journey of building, teaching, and leading in AI and data.', icon: Briefcase },
  { title: 'Leadership', desc: 'Leading DA8A Labs and IEEE initiatives with a focus on community, excellence, and impact.', icon: Shield },
  { title: 'Teaching', desc: 'University lecturer and corporate trainer — making complex topics accessible and practical.', icon: GraduationCap },
  { title: 'Research', desc: 'Applied research in ML, NLP, and analytics with real industry datasets and constraints.', icon: Lightbulb },
  { title: 'Corporate Experience', desc: 'Delivering BI and AI solutions for banking, telecom, retail, and healthcare organizations.', icon: Briefcase },
  { title: 'Achievements', desc: 'Recognized for excellence in education, training, and technology leadership.', icon: Award },
  { title: 'Speaking Engagements', desc: 'Speaker at industry events, universities, and IEEE conferences.', icon: Mic },
  { title: 'Mentorship', desc: 'Personally mentoring students through career transitions, portfolio building, and interviews.', icon: Users },
];

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="The Founder"
        title={<>Muhammad Rafay <span className="gradient-text">Shaikh</span></>}
        description="Founder & CEO, DA8A Labs. Data Scientist | AI & Business Intelligence Specialist | Corporate Trainer | University Educator | IEEE Leader | Technology Strategist."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/contact">Connect with Rafay <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="glass">
            <a href="https://rafay183.github.io" target="_blank" rel="noopener noreferrer">
              View Portfolio <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="glass-strong rounded-3xl p-8 lg:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 bg-primary/20 rounded-full blur-3xl" />
              <div className="relative">
                <div className="h-32 w-32 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-heading text-5xl font-bold mx-auto mb-6">
                  MR
                </div>
                <h3 className="font-heading text-2xl font-bold text-center mb-2">Muhammad Rafay Shaikh</h3>
                <p className="text-center text-muted-foreground mb-6">Founder &amp; CEO, DA8A Labs</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Data Scientist', 'AI Specialist', 'BI Specialist', 'Corporate Trainer', 'University Educator', 'IEEE Leader', 'Tech Strategist'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full glass text-xs font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionHeader
              align="left"
              eyebrow="Mission & Vision"
              title="A message from the founder"
            />
            <div className="mt-6 glass rounded-2xl p-6 relative">
              <Quote className="h-8 w-8 text-primary/30 mb-3" />
              <p className="text-lg leading-relaxed text-foreground italic">
                &ldquo;I founded DA8A Labs because I believe education should produce
                innovators and industry-ready professionals—not just certificate holders.
                Our mission is to bridge the gap between academia and industry through
                practical implementation, mentorship, innovation and real-world problem solving.&rdquo;
              </p>
              <p className="mt-4 text-sm text-muted-foreground">— Muhammad Rafay Shaikh</p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="Deep expertise across the AI & data stack"
        />
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {expertise.map((e) => (
            <div key={e.label} className="glass rounded-2xl p-5 text-center hover:border-primary/40 transition-colors">
              <e.icon className="h-7 w-7 text-primary mx-auto mb-3" />
              <p className="text-sm font-medium">{e.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Professional Journey"
          title="A timeline of building, teaching & leading"
        />
        <div className="mt-14 relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-16">
                <div className="absolute left-0 h-12 w-12 rounded-xl glass-strong flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="glass rounded-2xl p-5">
                  <span className="text-xs font-semibold text-accent">{item.year}</span>
                  <h3 className="font-heading font-semibold mt-1 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-card/20">
        <SectionHeader
          eyebrow="In Depth"
          title="The full picture"
          description="Every facet of Rafay's professional life — from research to mentorship."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {sections.map((s) => (
            <div key={s.title} className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors">
              <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl mx-auto text-center glass-strong rounded-3xl p-10">
          <Heart className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4 text-balance">
            Education should produce innovators — not just certificate holders.
          </h2>
          <p className="text-muted-foreground mb-8">
            That belief drives everything at DA8A Labs. It shapes our curriculum, our mentorship,
            and our commitment to every learner who walks through our doors.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/about">Learn About DA8A Labs <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
