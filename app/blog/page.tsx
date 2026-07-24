import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/lib/data';
import { ArrowRight, Clock, Calendar, User } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog — AI, Data Science & Career Insights',
  description: 'Insights and tutorials on AI, Machine Learning, Python, Power BI, SQL, Analytics, Career, and Technology from DA8A Labs.',
};

const categories = ['All', 'AI', 'Machine Learning', 'Python', 'Power BI', 'SQL', 'Analytics', 'Career', 'Technology'];

export default function BlogPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Insights from the <span className="gradient-text">DA8A Labs team</span></>}
        description="Tutorials, career advice, and deep dives on AI, Machine Learning, Python, Power BI, SQL, Analytics, and Technology."
      />

      <Section>
        {/* Featured post */}
        <Link href="/blog" className="block mb-12">
          <div className="glass-strong rounded-3xl overflow-hidden grid md:grid-cols-2 gap-0 group">
            <div className="relative h-64 md:h-auto bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 flex items-center justify-center p-12">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <span className="relative px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">Featured</span>
            </div>
            <div className="p-8 lg:p-10">
              <span className="text-xs font-semibold text-accent">{featured.category}</span>
              <h2 className="font-heading text-2xl lg:text-3xl font-bold mt-3 mb-4 group-hover:text-primary transition-colors">{featured.title}</h2>
              <p className="text-muted-foreground mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {featured.author}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {featured.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {featured.readTime}</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-full text-sm font-medium glass text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Post grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <Link key={post.title} href="/blog" className="glass rounded-2xl overflow-hidden group hover:border-primary/40 transition-colors">
              <div className="h-40 bg-gradient-to-br from-primary/15 to-accent/15 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <span className="relative px-3 py-1 rounded-full bg-background/60 text-xs font-medium">{post.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-card/20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl font-bold mb-4 text-balance">
            Never miss an insight
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Subscribe to our newsletter for AI insights, tutorials, and career tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-background/60 rounded-lg px-4 py-3 text-sm border border-border focus:border-primary focus:outline-none"
            />
            <Button type="submit" className="shadow-glow">
              Subscribe <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </Section>
    </>
  );
}
