import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, text, align = 'left' }: SectionHeadingProps) {
  const center = align === 'center';
  return (
    <div className={center ? 'mx-auto max-w-xl text-center' : 'max-w-xl'}>
      <Reveal>
        <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="h2 mt-4">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.12}>
          <p className="lead mt-4">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
