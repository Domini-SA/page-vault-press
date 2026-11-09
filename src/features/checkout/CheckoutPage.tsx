import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { BRAND, checkout } from '@/shared/content';
import { editionBySlug, FEATURED, usdCents } from '@/shared/editions';
import {
  ArrowLink,
  Button,
  cn,
  container,
  Eyebrow,
  LockIcon,
  PlusIcon,
  PriceCompact,
  RecordRow,
  Spinner,
  Stamp,
  WarningIcon,
} from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06): barra com logo e "Secure checkout by 2thx"; resumo em verde com as linhas da ficha e o total;
 * coluna branca de pagamento. O cartão é digitado na página hospedada da 2thx, então aqui ficam os estados
 * inicial · processando (campos travados, sem clique duplo) · recusado (o provedor volta com ?payment=declined) ·
 * erro de rede. Sucesso = /thanks?ref=…  Edição por ?edition=<slug> (padrão: Frankenstein).
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const edition = editionBySlug(search.get('edition')) ?? FEATURED;
  const price = usdCents(edition.price);
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, edition.slug);
    try {
      window.location.assign(await startCheckout(edition.slug, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className={cn(container, 'flex min-h-16 items-center justify-between gap-4')}>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center display text-xl whitespace-nowrap sm:text-logo"
            aria-label={checkout.back}
          >
            {BRAND}
          </Link>
          <p className="flex items-center gap-1.5 text-label whitespace-nowrap sm:text-body-s">
            <LockIcon className="size-4" />
            {checkout.secure}
          </p>
        </div>
      </header>

      <main
        id="content"
        className="grid min-h-[calc(100svh-4rem)] grid-rows-[auto_1fr] bg-surface md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
      >
        {/* Resumo do pedido */}
        <div className="bg-bg px-5 py-4 md:px-8 md:py-10 lg:pl-[max(2.5rem,calc(50vw-42rem))]">
          <button
            type="button"
            className="flex min-h-12 w-full items-center justify-between gap-4 text-left text-body-m font-medium md:hidden"
            aria-expanded={summaryOpen}
            aria-controls="order-summary"
            onClick={() => setSummaryOpen((o) => !o)}
          >
            {checkout.summaryToggle(edition.title, price)}
            <PlusIcon open={summaryOpen} />
          </button>

          <div id="order-summary" className={cn('max-w-[31rem] md:block', !summaryOpen && 'hidden')}>
            <div className="mt-4 flex items-start justify-between gap-4 md:mt-2">
              <Eyebrow className="pt-1">{checkout.yourOrder}</Eyebrow>
              <Stamp year={edition.firstPrinted} animate={false} className="-mb-6 size-16 md:size-[5.5rem]" />
            </div>
            <h1 className="display text-h2 font-extrabold lg:text-h1">{edition.title}</h1>
            <p className="mt-2 font-display text-body-m text-ink-soft">{checkout.editionLine(edition.subtitle)}</p>
            <dl className="mt-4">
              {checkout.rows(edition.firstPrinted).map((r) => (
                <RecordRow
                  key={r.key}
                  k={r.key}
                  value={r.value}
                  className="grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] px-4 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]"
                />
              ))}
            </dl>
            <div className="flex items-center justify-between gap-4 border-y-2 border-line px-4 py-4">
              <p className="label">{checkout.total}</p>
              <PriceCompact price={price} meta={checkout.oneTime} />
            </div>
          </div>
        </div>

        {/* Pagamento */}
        <div className="px-5 pt-8 pb-16 md:px-12 md:pt-14 lg:px-24">
          <div className="max-w-[27.5rem]">
            <h2 className="display text-h3 font-semibold">{checkout.title}</h2>

            <AnimatePresence initial={false}>
              {alert && (
                <motion.div
                  role="alert"
                  className="overflow-hidden"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: duration.base, ease: easing.standard }}
                >
                  <div className="mt-5 flex gap-3 border border-error bg-error-surface p-4">
                    <WarningIcon className="mt-0.5 text-error" />
                    <div>
                      <p className="text-body-m font-medium text-error">{alert.title}</p>
                      <p className="mt-1 text-body-s text-error">{alert.body}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-5 text-body-m text-ink-soft">{checkout.body}</p>

            <Button onClick={pay} loading={busy} className="mt-7 w-full">
              <span role={busy ? 'status' : undefined}>
                {busy ? checkout.processing : state === 'idle' ? checkout.pay(price) : checkout.retry(price)}
              </span>
            </Button>

            {busy ? (
              <p className="mt-4 flex items-center gap-2 text-body-s text-ink-soft">
                <Spinner className="size-3.5" />
                {checkout.processingNote}
              </p>
            ) : (
              state === 'network' && (
                <ArrowLink href="/access" className="mt-3">
                  {checkout.checkLibrary}
                </ArrowLink>
              )
            )}

            <p className="mt-6 text-body-s text-ink-soft">{checkout.footnote}</p>
          </div>
        </div>
      </main>
    </>
  );
}
