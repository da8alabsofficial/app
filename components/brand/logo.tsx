import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn('inline-block', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DA8A Labs logo"
    >
      <defs>
        <linearGradient id="da8a-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#da8a-grad)" />
      <path
        d="M11 11h7.5c4.7 0 8.5 3.8 8.5 8.5S23.2 28 18.5 28H11V11zm5 4.5v8h2.5c2.2 0 4-1.8 4-4s-1.8-4-4-4H16z"
        fill="white"
      />
      <circle cx="29" cy="29" r="3" fill="white" />
    </svg>
  );
}
