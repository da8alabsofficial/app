import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { events } from '@/lib/data';
import { ArrowRight, Calendar, Clock, Video, Wrench, Users, Briefcase } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Events — Webinars, Workshops & Career Days',
  description: 'Join DA8A Labs events — free demo classes, hands-on workshops, panel discussions, and career days. Learn AI and data science live.',
};

const typeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Webinar: Video,
  Workshop: Wrench,
  Panel: Users,
  Career: Briefcase,
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title={<>Learn live with <span className="gradient-text">DA8A Labs</span></>}
        description="Free demo classes, hands-on workshops, panel discussions, and career days. Join us live and experience project-based learning firsthand."
      >
        <Button asChild size="lg" className="shadow-glow">
          <Link href="/contact">Register for an Event <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </PageHero>

      <Section>
        <div className="space-y-5 max-w-4xl mx-auto">
          {events.map((e, i) => {
            const Icon = typeIcons[e.type] ?? Calendar;
            return (
              <div key={i} className="glass-strong rounded-2xl p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 hover:border-primary/40 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="lg:hidden">
                    <span className="px-2.5 py-1 rounded-md bg-muted/40 text-xs">{e.type}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="hidden lg:block mb-2">
                    <span className="px-2.5 py-1 rounded-md bg-muted/40 text-xs">{e.type}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-1.5 group-hover:text-primary transition-colors">{e.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{e.desc}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-accent" /> {e.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-accent" /> {e.time}</span>
                  </div>
                </div>
                <Button asChild variant="outline" className="glass shrink-0">
                  <Link href="/contact">Register</Link>
                </Button>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl font-bold mb-4 text-balance">
            Want an event for your organization?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            We deliver custom workshops and webinars for companies, universities, and communities.
          </p>
          <Button asChild size="lg" className="shadow-glow">
            <Link href="/corporate-training">Explore Corporate Training <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
