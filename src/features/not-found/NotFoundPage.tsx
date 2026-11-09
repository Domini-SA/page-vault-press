import { motion } from 'motion/react';

import { notFound, sampleLabel } from '@/shared/content';
import { ArrowLink, ButtonLink, cn, container, Eyebrow, RecordRow } from '@/shared/design-system';
import { barVariants, cascade, cascadeItem } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

import { nearest } from './nearest';

/*
 * 404 (06): "Shelf mark 404 · not in the catalogue", título em Piazzolla e a ficha com o endereço pedido, o status
 * e o endereço mais próximo; a barra de vigência "1818 → 404" é a piada visual. Abaixo de 768 a ficha desce. O
 * status HTTP 404 vem do nginx; aqui a página ganha noindex (App).
 */
export function NotFoundPage({ known }: { known: Record<string, string> }) {
  const path = usePathname();
  const near = nearest(path, Object.keys(known));

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)]')}>
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
      >
        <div className="py-12 md:py-20 md:pr-10">
          <motion.div variants={cascadeItem}>
            <Eyebrow accent>{notFound.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h1 font-extrabold">
            {notFound.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[36rem] text-body-l text-ink-soft">
            {notFound.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href="/#editions">{notFound.editions}</ButtonLink>
            <ArrowLink href="/sample">{sampleLabel}</ArrowLink>
          </motion.div>
        </div>

        <motion.div
          variants={cascadeItem}
          className="border-t border-line pt-6 pb-14 md:border-t-0 md:border-l md:pt-16 md:pl-4"
        >
          <dl>
            <RecordRow
              k={notFound.requested}
              value={<span className="break-all">{path}</span>}
              note={notFound.requestedNote(near)}
              className="grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] px-3"
            />
            <RecordRow
              k={notFound.status}
              value={notFound.statusValue}
              note={notFound.statusNote}
              className="grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] px-3"
            />
            <RecordRow
              k={notFound.nearest}
              value={
                <Link href={near ?? '/'} className="underline-offset-4 hover:text-accent-text hover:underline">
                  {near ?? notFound.nearestNone}
                </Link>
              }
              note={near ? known[near] : notFound.nearestNoneNote}
              className="grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] border-b px-3"
            />
          </dl>
          <div className="mt-10 flex flex-col gap-3 px-3 sm:flex-row sm:items-center sm:gap-5">
            <motion.span
              aria-hidden
              className="flex h-8 w-32 shrink-0 origin-left items-center justify-between bg-accent px-2.5 font-mono text-label text-ink-inverse"
              variants={barVariants}
            >
              <span>{notFound.bar[0]}</span>
              <span>{notFound.bar[1]}</span>
            </motion.span>
            <p className="text-body-s text-ink-soft">{notFound.barNote}</p>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
