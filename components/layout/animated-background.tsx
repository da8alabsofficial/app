'use client';

import { motion } from 'framer-motion';

export function AnimatedBackground({ variant = 'default' }: { variant?: 'default' | 'subtle' }) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid opacity-30 mask-radial" />
      {variant !== 'subtle' && (
        <>
          <motion.div
            className="absolute top-[-10%] left-[10%] h-[40rem] w-[40rem] rounded-full bg-primary/20 blur-[120px]"
            animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-[-10%] right-[5%] h-[35rem] w-[35rem] rounded-full bg-accent/20 blur-[120px]"
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}
    </div>
  );
}
