import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform.
export const duration = {
  instant: 0.08,
  fast: 0.16,
  base: 0.24,
  bar: 0.6, // barras de vigência crescendo
  count: 0.9, // anos contando em mono
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  out: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/** Atraso entre barras (60 ms no 07) e o atraso inicial do herói (300 ms, 06 "Hero motion"). */
export const STAGGER = 0.06;
export const HERO_DELAY = 0.3;

// Entrada de seção (07): o conteúdo sobe 12 px com fade, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easing.standard, delay: i * STAGGER },
  }),
};

// Barra de vigência: cresce da esquerda para a direita.
export const barVariants: Variants = {
  hidden: { scaleX: 0 },
  shown: (i: number = 0) => ({
    scaleX: 1,
    transition: { duration: duration.bar, ease: easing.out, delay: HERO_DELAY + i * STAGGER },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: STAGGER, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easing.standard } },
};
