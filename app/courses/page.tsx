'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  BrainCircuit, Cpu, BarChart3, LayoutDashboard, PieChart, Code2, Database, TrendingUp,
  ArrowRight, CheckCircle2, Clock, Users, Award, Briefcase, ChevronDown, Star, BookOpen, FileText, User,
} from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { courses, type Course } from '@/lib/data';

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  BrainCircuit, Cpu, BarChart3, LayoutDashboard, PieChart, Code2, Database, TrendingUp,
};

export default function CoursesPage() {
  const [expanded, setExpanded] = useState<string | null>(courses[0].slug);

  return (
    <>
      <PageHero
        eyebrow="Courses"
        title={<>Build real skills with <span className="gradient-text">project-based courses</span></>}
        description="Every course includes an overview, learning outcomes, curriculum, projects, assignments, a verifiable certificate, career path, instructor info, and FAQs."
      />

      <Section>
        <div className="space-y-6">
          {courses.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
              expanded={expanded === course.slug}
              onToggle={() => setExpanded(expanded === course.slug ? null : course.slug)}
            />
          ))}
        </div>
      </Section>
    </>
  );
}

function CourseCard({ course, expanded, onToggle }: { course: Course; expanded: boolean; onToggle: () => void }) {
  const Icon = courseIcons[course.icon] ?? BrainCircuit;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-strong rounded-3xl overflow-hidden"
    >
      <button onClick={onToggle} className="w-full text-left p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6">
        <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center shrink-0`}>
          <Icon className="h-8 w-8 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="font-heading text-xl lg:text-2xl font-bold">{course.title}</h3>
            {course.featured && (
              <Badge className="bg-primary/20 text-primary border-primary/30">
                <Star className="h-3 w-3 mr-1 fill-primary" /> Flagship
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm lg:text-base mb-3">{course.tagline}</p>
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Award className="h-3.5 w-3.5 text-primary" /> {course.level}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-accent" /> {course.duration}</span>
            <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-success" /> {course.format}</span>
          </div>
        </div>
        <ChevronDown className={`h-6 w-6 text-muted-foreground transition-transform shrink-0 ${expanded ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 lg:px-8 pb-8 border-t border-border pt-6 grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> Overview</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{course.overview}</p>

                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> Learning Outcomes</h4>
                <ul className="space-y-2 mb-6">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" /> {o}
                    </li>
                  ))}
                </ul>

                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><Briefcase className="h-4 w-4 text-accent" /> Projects</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.projects.map((p) => (
                    <span key={p} className="px-3 py-1.5 rounded-lg bg-muted/40 text-xs">{p}</span>
                  ))}
                </div>

                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-success" /> Career Path</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.careerPath.map((c) => (
                    <Badge key={c} variant="outline" className="border-primary/30 text-primary">{c}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> Curriculum</h4>
                <div className="space-y-3 mb-6">
                  {course.curriculum.map((mod, i) => (
                    <div key={i} className="glass rounded-xl p-4">
                      <p className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <span className="h-6 w-6 rounded-md bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">{i + 1}</span>
                        {mod.module}
                      </p>
                      <div className="flex flex-wrap gap-1.5 ml-8">
                        {mod.topics.map((t) => (
                          <span key={t} className="text-xs text-muted-foreground px-2 py-0.5 rounded bg-muted/30">{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><User className="h-4 w-4 text-accent" /> Instructor</h4>
                <div className="glass rounded-xl p-4 mb-6 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">MR</div>
                  <div>
                    <p className="font-semibold text-sm">Muhammad Rafay Shaikh</p>
                    <p className="text-xs text-muted-foreground">Founder & CEO, DA8A Labs</p>
                  </div>
                </div>

                <h4 className="font-heading font-semibold mb-3 flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> FAQs</h4>
                <div className="space-y-2 mb-6">
                  {course.faqs.map((f) => (
                    <div key={f.q} className="glass rounded-xl p-4">
                      <p className="text-sm font-medium mb-1">{f.q}</p>
                      <p className="text-xs text-muted-foreground">{f.a}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button asChild className="shadow-glow flex-1">
                    <Link href="/contact">Enroll Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                  <Button asChild variant="outline" className="glass">
                    <Link href="/contact">Book Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
