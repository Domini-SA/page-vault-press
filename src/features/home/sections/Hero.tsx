import { motion } from 'motion/react';

import { ctaLabel, hero, sampleLabel } from '@/shared/content';
import { AXIS, BY_YEAR, FEATURED, freeToReprint } from '@/shared/editions';
import {
  ArrowLink,
  BarAxis,
  Barcode,
  ButtonLink,
  cn,
  container,
  EditionMockup,
  Eyebrow,
  RecordRow,
  Stamp,
  VigenciaBar,
} from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing, HERO_DELAY, STAGGER } from '@/shared/motion/tokens';

/*
 * Herói (06 + 07): grade assimétrica. À esquerda o título da edição em Piazzolla, a frase da prova e a compra; embaixo
 * as barras de vigência das quatro obras com o carimbo de 1818. À direita a página de rosto + e-reader e a ficha
 * (fonte, notas, correções, versão) com o código de barras. LCP é o título em HTML, visível sem esperar a animação.
 * Motion (06 "Hero motion"): depois de 300 ms as barras crescem (60 ms entre elas), os anos contam e as linhas da
 * ficha sobem 12 px. Reduzido: estado final.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative border-b border-line">
      <div className={cn(container, 'hero-grid')}>
        {/* Título */}
        <div className="pt-6 pb-6 [grid-area:intro] lg:pt-7 lg:pr-8 lg:pb-8">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="mt-5 lg:mt-7">
            <span className="block font-display text-hero font-extrabold tracking-[-0.02em]">{FEATURED.title}</span>
            <span className="mt-2 block font-display text-subtitle">{FEATURED.subtitle}</span>
          </h1>
          <p className="mt-4 max-w-[40rem] text-body-l">{hero.body}</p>
        </div>

        {/* Compra: logo abaixo do texto no desktop, depois das barras no mobile (06) */}
        <div className="flex flex-col gap-2 pb-8 [grid-area:cta] sm:flex-row sm:items-center sm:gap-6 lg:pr-8 lg:pb-14">
          <ButtonLink id="hero-cta" href="/checkout" className="w-full sm:w-auto">
            {ctaLabel}
          </ButtonLink>
          <ArrowLink href="/sample">{sampleLabel}</ArrowLink>
        </div>

        {/* Página de rosto + e-reader */}
        <div className="border-t border-line pt-6 pb-6 [grid-area:mock] lg:border-t-0 lg:border-l lg:px-6 lg:pt-6 lg:pb-0">
          <EditionMockup className="mx-auto max-w-[32rem] lg:max-w-none" />
        </div>

        {/* Barras de vigência + carimbo */}
        <div className="relative border-t border-line pt-6 pb-8 [grid-area:bars] lg:pr-8 lg:pb-10">
          <Stamp
            year={FEATURED.firstPrinted}
            className="absolute top-12 right-0 size-24 sm:size-28 lg:-top-16 lg:right-8 lg:size-32"
          />
          <Eyebrow>{hero.barsTitle}</Eyebrow>
          <ul className="mt-5 flex flex-col gap-3 pr-24 sm:pr-32 lg:pr-0">
            {BY_YEAR.map((e, i) => {
              const free = freeToReprint(e.firstPrinted, e.authorDied);
              return (
                <li
                  key={e.slug}
                  className="group grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-center gap-3 lg:grid-cols-[minmax(0,13.5rem)_minmax(0,1fr)]"
                >
                  <span className="font-display text-compare leading-tight">
                    {e.title}
                    <span className="sr-only">: {hero.barsSr(e.firstPrinted, free)}</span>
                  </span>
                  <VigenciaBar span={{ from: e.firstPrinted, to: free }} index={i} className="hidden lg:block" />
                  <VigenciaBar span={{ from: e.firstPrinted, to: free }} index={i} compact className="lg:hidden" />
                </li>
              );
            })}
          </ul>
          <BarAxis ticks={AXIS.ticks} className="mt-6 ml-[calc(13.5rem+0.75rem)] hidden lg:block" />
        </div>

        {/* Ficha (desktop) */}
        <motion.div
          className="hidden border-t border-l border-line [grid-area:ficha] lg:grid lg:grid-cols-[minmax(0,1fr)_4.5rem]"
          variants={cascade}
          initial="hidden"
          animate="shown"
          transition={{ delayChildren: HERO_DELAY + 4 * STAGGER }}
        >
          <dl>
            {hero.ficha.map((r, i) => (
              <motion.div
                key={r.key}
                variants={cascadeItem}
                transition={{ duration: duration.base, ease: easing.standard, delay: HERO_DELAY + i * STAGGER }}
              >
                <RecordRow
                  k={r.key}
                  value={r.value}
                  note={r.note}
                  className={cn(
                    'px-4 py-5 lg:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]',
                    i === 0 && 'border-t-0',
                  )}
                />
              </motion.div>
            ))}
          </dl>
          <div className="border-l border-line px-4 py-5">
            <Barcode className="h-full min-h-60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
