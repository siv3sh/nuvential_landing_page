import { type ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}

export function Marquee({ children, reverse = false, className = '' }: MarqueeProps) {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      {/* Three copies, so the strip still fills very wide screens as it loops. */}
      {[0, 1, 2].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy > 0}
          className={`flex shrink-0 items-center gap-12 pr-12 ${
            reverse ? 'animate-marquee-reverse' : 'animate-marquee'
          }`}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
