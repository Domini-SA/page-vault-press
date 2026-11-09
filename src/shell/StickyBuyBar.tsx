import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { PRICE, stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Barra fixa de compra (07, só abaixo de 768): tinta, título da edição, preço e botão ultravioleta. Aparece quando
 * o CTA do herói sai da tela e some sobre a seção de preço e o rodapé. Área segura de 28 px embaixo. Com reduced
 * motion aparece no lugar.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    // No mobile o CTA do herói fica abaixo da primeira dobra (06): a barra só entra depois que ele passou para cima.
    const cta = document.querySelector('#hero-cta');
    const hiders = [...document.querySelectorAll('#price, footer')];
    let ctaPassed = false;
    const covering = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === cta) ctaPassed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) covering.add(e.target);
        else covering.delete(e.target);
      });
      setShow(ctaPassed && covering.size === 0);
    });
    [cta, ...hiders].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="on-deep fixed inset-x-0 bottom-0 z-40 bg-bg-deep text-ink-inverse md:hidden"
          initial={reduce ? false : { y: 96 }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: 96 }}
          transition={{ duration: duration.base, ease: easing.standard }}
        >
          <div className="flex min-h-20 items-center justify-between gap-4 px-5 pt-3 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
            <p className="leading-tight">
              <span className="block label">{stickyBar.meta}</span>
              <span className="mt-1 block font-mono text-record font-medium">{PRICE}</span>
            </p>
            <ButtonLink href="/checkout" variant="accent" className="min-h-12 shrink-0 px-4 whitespace-nowrap">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
