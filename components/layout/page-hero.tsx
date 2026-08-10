'use client';

import { motion } from 'framer-motion';
import { AnimatedBackground } from '@/components/layout/animated-background';
import { cn } from '@/lib/utils';

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
  videoSrc,
  videoOpacity = 20,
  posterSrc,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  /** Path to a background video (e.g. '/videos/founder-banner.mp4') */
  videoSrc?: string;
  /** Opacity of the video overlay, 0-100. Defaults to 20 (light). */
  videoOpacity?: number;
  /** Optional poster image shown before the video loads */
  posterSrc?: string;
}) {
  return (
    <section className={cn('relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden', className)}>
      <AnimatedBackground />

      {videoSrc && (
        <video
          key={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          style={{ opacity: videoOpacity / 100 }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-primary mb-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {eyebrow}
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance"
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed text-balance"
            >
              {description}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
