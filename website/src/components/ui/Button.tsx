import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'solid' | 'outline' | 'light';

interface Common {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium tracking-wide transition-colors duration-300';
const VARIANTS: Record<Variant, string> = {
  solid: 'bg-charcoal text-white hover:bg-wood-600',
  outline: 'border border-charcoal/20 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white',
  light: 'bg-white text-charcoal hover:bg-cream',
};

export function LinkButton({ variant = 'solid', children, className = '', icon, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {icon}
    </a>
  );
}

export function Button({ variant = 'solid', children, className = '', icon, type = 'button', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${BASE} ${VARIANTS[variant]} disabled:pointer-events-none disabled:opacity-50 ${className}`} {...rest}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
