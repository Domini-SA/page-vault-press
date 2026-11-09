import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { revealVariants } from '@/shared/motion/tokens';

const tags = { div: motion.div, p: motion.p, h2: motion.h2, li: motion.li, ul: motion.ul, dl: motion.dl } as const;

/** Entrada de seção (07): o conteúdo sobe 12 px com fade, uma vez. `i` escalona irmãos em 60 ms. */
export function Reveal({
  as = 'div',
  i = 0,
  className,
  id,
  children,
}: {
  as?: keyof typeof tags;
  i?: number;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag
      id={id}
      className={className}
      variants={revealVariants}
      custom={i}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    >
      {children}
    </Tag>
  );
}
