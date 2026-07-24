'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight, Play, Sparkles, Radio, FolderGit2, Hammer, Briefcase, Database,
  Github, GitBranch, Linkedin, FileText, Users, Compass, GraduationCap,
  Plane, DollarSign, UsersRound, BadgeCheck, BookOpen, Keyboard, Rocket, Trophy,
  CheckCircle2, Star, Quote, BrainCircuit, Cpu, BarChart3, LayoutDashboard,
  PieChart, Code2, TrendingUp, Database as DbIcon, Shield, Zap, Target, Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, SectionHeader } from '@/components/layout/section';
import { AnimatedBackground } from '@/components/layout/animated-background';
import { StatsBar } from '@/components/layout/stats-bar';
import { courses, trustBadges, whyChooseUs, learningJourney, ourPromise, testimonials } from '@/lib/data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Radio, FolderGit2, Hammer, Briefcase, Database, Github, GitBranch, Linkedin,
  FileText, Users, Compass, GraduationCap, Plane, DollarSign, UsersRound, BadgeCheck,
  BookOpen, Keyboard, Rocket, Trophy,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <WhyChooseUs />
      <LearningPhilosophy />
      <OurPromise />
      <FeaturedBootcamp />
      <Stats />
      <FeaturedCourses />
      <Testimonials />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <AnimatedBackground />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-primary mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Pakistan&apos;s Premium AI & Data Science Company
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-balance"
            >
              Learn AI.
              <br />
              Build Real Projects.
              <br />
              <span className="gradient-text">Transform Your Career.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              Master Artificial Intelligence, Data Science, Machine Learning, Analytics,
              Python, SQL, Power BI and Business Intelligence through immersive hands-on
              training, end-to-end project-based learning, industry mentorship and
              real-world implementation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="shadow-glow group">
                <Link href="/courses">
                  Enroll Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass">
                <Link href="/contact">Book Free Demo Class</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/courses">
                  <Play className="mr-2 h-4 w-4" /> Watch Demo
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-primary to-accent"
                    />
                  ))}
                </div>
                <span>500+ professionals trained</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
                <span className="ml-1">4.9 rating</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-primary/60"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
        />
      ))}

      {/* Main dashboard mockup */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-strong rounded-2xl p-5 shadow-2xl relative z-10"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BrainCircuit className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold">AI Dashboard</p>
              <p className="text-xs text-muted-foreground">Live analytics</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-warning/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-success/60" />
          </div>
        </div>

        {/* Mini chart */}
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Students', value: '2.4K', icon: Users, color: 'text-primary' },
              { label: 'Projects', value: '850', icon: FolderGit2, color: 'text-accent' },
              { label: 'Accuracy', value: '96%', icon: Target, color: 'text-success' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-muted/40 p-3">
                <s.icon className={`h-4 w-4 ${s.color} mb-1.5`} />
                <p className="font-heading text-lg font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="rounded-xl bg-muted/40 p-4">
            <p className="text-xs text-muted-foreground mb-3">Model Performance</p>
            <div className="flex items-end justify-between h-24 gap-2">
              {[60, 75, 45, 90, 70, 85, 95].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                  className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-accent"
                />
              ))}
            </div>
          </div>

          {/* Code snippet */}
          <div className="rounded-xl bg-background/80 p-3 font-mono text-xs">
            <div className="flex items-center gap-2 mb-2">
              <Code2 className="h-3.5 w-3.5 text-accent" />
              <span className="text-muted-foreground">model.py</span>
            </div>
            <p className="text-primary">from sklearn import ensemble</p>
            <p className="text-foreground">model = ensemble.<span className="text-accent">RandomForest</span>()</p>
            <p className="text-foreground">model.<span className="text-accent">fit</span>(X_train, y_train)</p>
            <p className="text-success">acc = model.score(X_test, y_test)</p>
          </div>
        </div>
      </motion.div>

      {/* Floating accent card */}
      <motion.div
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-6 -left-6 glass-strong rounded-xl p-4 shadow-xl z-20"
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-success/20 flex items-center justify-center">
            <Trophy className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-sm font-semibold">Career Ready</p>
            <p className="text-xs text-muted-foreground">Job placement support</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -top-4 -right-4 glass-strong rounded-xl p-3 shadow-xl z-20"
      >
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-warning" />
          <span className="text-xs font-medium">Live Coding</span>
        </div>
      </motion.div>
    </div>
  );
}

function TrustBadges() {
  return (
    <section className="py-10 border-y border-border bg-card/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 text-center sm:text-left justify-center sm:justify-start"
            >
              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
              <span className="text-xs sm:text-sm text-muted-foreground font-medium">{badge}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <Section id="why">
      <SectionHeader
        eyebrow="Why DA8A Labs"
        title={<>Why Choose <span className="gradient-text">DA8A Labs</span></>}
        description="We don't teach software. We build AI professionals through immersive, end-to-end project-based learning, hands-on implementation, industry mentorship and career transformation."
      />
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {whyChooseUs.map((item, i) => {
          const Icon = iconMap[item.icon] ?? CheckCircle2;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 hover:border-primary/40 transition-colors group"
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-sm mb-1.5">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

function LearningPhilosophy() {
  return (
    <Section className="bg-card/20">
      <SectionHeader
        eyebrow="Learning Philosophy"
        title={<>We don&apos;t teach software. <span className="gradient-text">We build professionals.</span></>}
        description="Instead of simply teaching software, we build professionals. Every learner follows a structured journey from concept to career."
      />
      <div className="mt-16 relative">
        <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6 lg:gap-2">
          {learningJourney.map((step, i) => {
            const Icon = iconMap[step.icon] ?? BookOpen;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="relative z-10 inline-flex h-24 w-24 rounded-2xl glass items-center justify-center mx-auto hover:border-primary/50 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                  <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium">{step.step}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function OurPromise() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Our Promise"
        title="Every learner will experience"
        description="A complete, immersive learning experience — not just lectures. Here is everything included in every DA8A Labs program."
      />
      <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
        {ourPromise.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="px-4 py-2.5 rounded-full glass text-sm font-medium hover:border-primary/40 hover:text-primary transition-colors"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function FeaturedBootcamp() {
  const bootcamp = courses[0];
  const bootcampIcons = [BrainCircuit, Cpu, BarChart3, LayoutDashboard, PieChart, Code2, TrendingUp, Database, Shield, Github, Rocket, Trophy, Award];
  return (
    <Section className="bg-card/20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-8 lg:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 h-64 w-64 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold mb-4">
              <Star className="h-3 w-3 fill-primary" /> Flagship Bootcamp
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-3">{bootcamp.title}</h2>
            <p className="text-muted-foreground text-lg mb-6">{bootcamp.tagline}</p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center"><Trophy className="h-4 w-4 text-primary" /></div>
                <span><strong>8 Weeks</strong> immersive</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center"><Users className="h-4 w-4 text-accent" /></div>
                <span><strong>Live</strong> interactive classes</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-9 w-9 rounded-lg bg-success/10 flex items-center justify-center"><BadgeCheck className="h-4 w-4 text-success" /></div>
                <span><strong>Verifiable</strong> certificate</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {['Python', 'NumPy', 'Pandas', 'SQL', 'Power BI', 'Tableau', 'Machine Learning', 'Statistics', 'Data Visualization', 'Git', 'GitHub', 'Streamlit', 'Flask', 'Portfolio', 'Capstone Project', 'Career Preparation'].map((item, i) => {
                const Icon = bootcampIcons[i % bootcampIcons.length];
                return (
                  <div key={item} className="flex items-center gap-2.5 rounded-xl bg-muted/30 px-3 py-2.5">
                    <Icon className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-glow">
                <Link href="/courses">View Full Curriculum <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass">
                <Link href="/contact">Book Free Demo</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Stats() {
  return (
    <Section>
      <StatsBar stats={[
        { value: 500, suffix: '+', label: 'Professionals Trained' },
        { value: 850, suffix: '+', label: 'Projects Built' },
        { value: 50, suffix: '+', label: 'Corporate Clients' },
        { value: 96, suffix: '%', label: 'Satisfaction Rate' },
      ]} />
    </Section>
  );
}

function FeaturedCourses() {
  const featured = courses.slice(0, 4);
  const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    BrainCircuit, Cpu, BarChart3, LayoutDashboard, PieChart, Code2, Database, TrendingUp,
  };
  return (
    <Section className="bg-card/20">
      <SectionHeader
        eyebrow="Courses"
        title={<>Explore our <span className="gradient-text">flagship programs</span></>}
        description="Project-based, mentor-led programs designed to make you industry-ready."
      />
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((course, i) => {
          const Icon = courseIcons[course.icon] ?? BrainCircuit;
          return (
            <motion.div
              key={course.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors group flex flex-col"
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{course.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{course.tagline}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span className="px-2 py-1 rounded-md bg-muted/40">{course.level}</span>
                <span>{course.duration}</span>
              </div>
              <Button asChild variant="ghost" size="sm" className="w-full group-hover:text-primary">
                <Link href="/courses">Learn more <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
              </Button>
            </motion.div>
          );
        })}
      </div>
      <div className="text-center mt-10">
        <Button asChild variant="outline" size="lg" className="glass">
          <Link href="/courses">View All Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Success Stories"
        title={<>Our alumni <span className="gradient-text">speak for us</span></>}
        description="Real stories from professionals who transformed their careers with DA8A Labs."
      />
      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1 }}
            className="glass rounded-2xl p-6 flex flex-col"
          >
            <Quote className="h-8 w-8 text-primary/30 mb-3" />
            <div className="flex gap-0.5 mb-3">
              {[...Array(t.rating)].map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-warning text-warning" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <Section className="bg-card/20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative glass-strong rounded-3xl p-10 lg:p-16 text-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="relative">
          <Sparkles className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Ready to build your <span className="gradient-text">AI career?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
            Join 500+ professionals who transformed their careers with DA8A Labs.
            Book a free demo class today.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="shadow-glow">
              <Link href="/contact">Book Free Demo Class <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass">
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
