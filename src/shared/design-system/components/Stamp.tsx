import { motion, useReducedMotion } from 'motion/react';
import { useId } from 'react';

import { stamp } from '@/shared/content';
import { duration, easing, HERO_DELAY } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Carimbo (07, assinatura): o ano real da primeira impressão num selo ultravioleta, texto em anel. Decorativo
 * (aria-hidden): o ano também está no texto da ficha.
 * Motion: o 07 pede uma volta a cada 40 s; o molde não deixa nada em loop, então ele entra girado −40° (início do
 * "Hero motion" do 06) e assenta na posição de leitura, uma vez.
 */
export function Stamp({ year, className, animate = true }: { year: number; className?: string; animate?: boolean }) {
  const id = useId().replace(/:/g, '');
  const reduce = useReducedMotion();
  const still = reduce || !animate;
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 200 200"
      className={cn('block shrink-0', className)}
      initial={still ? false : { rotate: -40, opacity: 0 }}
      whileInView={{ rotate: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: duration.count, ease: easing.out, delay: HERO_DELAY }}
    >
      <circle cx="100" cy="100" r="100" className="fill-accent" />
      <path id={`ring-${id}`} d="M100,100 m-79,0 a79,79 0 1,1 158,0 a79,79 0 1,1 -158,0" fill="none" />
      <text className="fill-ink-inverse font-mono text-[15px] font-medium uppercase">
        <textPath href={`#ring-${id}`} textLength="492" lengthAdjust="spacing">
          {stamp.ring}
        </textPath>
      </text>
      <circle cx="100" cy="100" r="58" fill="none" className="stroke-ink-inverse" strokeWidth="2.5" />
      <text
        x="100"
        y="101"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-ink-inverse font-mono text-[40px] font-medium"
      >
        {year}
      </text>
    </motion.svg>
  );
}
