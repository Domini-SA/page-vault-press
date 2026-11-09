import { motion } from 'motion/react';

import { readOrder, refundUntil } from '@/features/checkout/api';
import { REFUND_DAYS, thanks } from '@/shared/content';
import { editionBySlug, FEATURED, usdCents } from '@/shared/editions';
import { ButtonLink, cn, container, Eyebrow, RecordRow } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /thanks (06): número do pedido em mono, "Thank you. Your edition is ready.", abrir a biblioteca ou baixar o EPUB,
 * e o recibo em etiqueta de gaveta (edição, valor, prazo de reembolso, atualizações). Abaixo de 1024 o recibo
 * desce para baixo da mensagem. Sem ?ref= não confirma nada.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref')?.slice(0, 40);
  const order = readOrder();
  const mine = order && order.id === ref ? order : null;
  const edition = editionBySlug(mine?.edition) ?? FEATURED;
  const at = mine ? new Date(mine.at) : new Date();
  const date = at.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  if (!ref) {
    return (
      <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] py-16 md:py-24')}>
        <motion.div variants={cascade} initial="hidden" animate="shown" className="max-w-[40rem]">
          <motion.div variants={cascadeItem}>
            <Eyebrow accent>{thanks.none.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h1 font-extrabold">
            {thanks.none.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 text-body-l text-ink-soft">
            {thanks.none.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.none.library}</ButtonLink>
            <ButtonLink href="/#editions" variant="secondary">
              {thanks.none.home}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </main>
    );
  }

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] py-12 md:py-20')}>
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,32.5rem)] lg:gap-16"
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow accent>{thanks.eyebrow(ref)}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-5 max-w-[36rem] display text-h1 font-extrabold">
            {thanks.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[34rem] text-body-l text-ink-soft">
            {thanks.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.library}</ButtonLink>
            <ButtonLink href="/samples/frankenstein-sample.epub" download variant="secondary">
              {thanks.download}
            </ButtonLink>
          </motion.div>
        </div>

        <motion.section
          variants={cascadeItem}
          aria-labelledby="receipt"
          className="self-start border border-line bg-surface"
        >
          <div className="on-deep flex items-center justify-between gap-4 bg-bg-deep px-5 py-3.5 text-ink-inverse">
            <h2 id="receipt" className="label">
              {thanks.receipt(ref)}
            </h2>
            <p className="label">{date}</p>
          </div>
          <dl className="px-4 pb-2">
            {thanks.rows(edition.title, usdCents(edition.price), refundUntil(at, REFUND_DAYS)).map((r, i) => (
              <RecordRow
                key={r.key}
                k={r.key}
                value={r.value}
                note={r.note}
                className={cn(
                  'max-sm:flex max-sm:flex-col max-sm:gap-1.5 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)]',
                  i === 0 && 'border-t-0',
                )}
              />
            ))}
          </dl>
        </motion.section>
      </motion.div>
    </main>
  );
}
