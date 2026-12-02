import ereaderImg from '@/assets/photos/ereader-glasses.jpg';
import { ctaLabel, erratum, faq, PRICE, pricing } from '@/shared/content';
import { FEATURED } from '@/shared/editions';
import {
  ButtonLink,
  cn,
  container,
  Eyebrow,
  FaqList,
  PriceTag,
  RecordRow,
  Reveal,
  Rule,
  Section,
  Stamp,
} from '@/shared/design-system';

/** Preço (06): título grande à esquerda; à direita a etiqueta com o carimbo pequeno e as linhas do que inclui. */
export function Pricing() {
  return (
    <Section
      id="price"
      labelledBy="price-title"
      inner="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,32.5rem)] lg:gap-20"
    >
      <Reveal>
        <Eyebrow>{pricing.eyebrow}</Eyebrow>
        <h2 id="price-title" className="mt-5 display text-h1 font-extrabold">
          {pricing.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h2>
        <p className="mt-8 max-w-[34rem] text-body-l text-ink-soft">{pricing.body}</p>
        <img
          src={ereaderImg}
          alt={pricing.photoAlt}
          width={1024}
          height={683}
          loading="lazy"
          decoding="async"
          className="mt-10 aspect-[3/2] w-full max-w-[34rem] border border-line object-cover object-[60%_50%]"
        />
      </Reveal>
      <Reveal i={1} className="relative">
        <Stamp
          year={FEATURED.firstPrinted}
          className="absolute -top-8 -right-2 z-10 size-20 sm:-right-8 sm:size-[5.5rem]"
        />
        <PriceTag label={pricing.tagLabel} price={PRICE} body={pricing.tagBody} />
        <dl>
          {pricing.rows.map((r, i) => (
            <RecordRow
              key={r.key}
              k={r.key}
              value={r.value}
              className={cn(
                'grid-cols-[minmax(0,8rem)_minmax(0,1fr)] px-4 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]',
                i === 0 && 'border-t-0',
              )}
            />
          ))}
        </dl>
        <ButtonLink href="/checkout" className="mt-3 w-full">
          {ctaLabel}
        </ButtonLink>
        <p className="mt-4 text-body-s text-ink-soft">{pricing.secure}</p>
      </Reveal>
    </Section>
  );
}

/** Errata do reembolso (06): ficha tracejada sobre papel pautado. */
export function Erratum() {
  return (
    <section aria-labelledby="erratum-title" className="relative ruled">
      <Rule className="absolute inset-x-0 top-0" />
      <div className={cn(container, 'flex justify-center py-16 md:py-20')}>
        <Reveal className="w-full max-w-[35rem] border border-dashed border-line bg-surface px-6 py-8 md:px-10">
          <Eyebrow accent>{erratum.eyebrow}</Eyebrow>
          <h2 id="erratum-title" className="mt-4 display text-h3 font-semibold">
            {erratum.title}
          </h2>
          <p className="mt-3 text-body-m text-ink-soft">{erratum.body}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <Section
      id="faq"
      labelledBy="faq-title"
      inner="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,42.5rem)] lg:gap-20"
    >
      <Reveal>
        <Eyebrow>{faq.eyebrow}</Eyebrow>
        <h2 id="faq-title" className="mt-4 display text-h2 font-extrabold">
          {faq.title}
        </h2>
      </Reveal>
      <Reveal i={1}>
        <FaqList items={faq.items} />
      </Reveal>
    </Section>
  );
}
