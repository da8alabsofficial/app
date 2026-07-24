'use client';

import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/use-count-up';

type Stat = { value: number; suffix?: string; prefix?: string; label: string };

export function StatsBar({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 ${className ?? ''}`}>
      {stats.map((stat, i) => (
        <StatCard key={i} {...stat} index={i} />
      ))}
    </div>
  );
}

function StatCard({
  value,
  suffix = '',
  prefix = '',
  label,
  index,
}: Stat & { index: number }) {
  const { value: count, ref } = useCountUp(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-2xl p-6 text-center"
    >
      <p ref={ref as React.RefObject<HTMLParagraphElement>} className="font-heading text-3xl sm:text-4xl font-bold gradient-text">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}
