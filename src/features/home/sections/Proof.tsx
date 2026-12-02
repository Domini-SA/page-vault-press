import wornBooksImg from '@/assets/photos/worn-old-books.jpg';
import { compare, record } from '@/shared/content';
import { ButtonLink, cn, DiffText, Eyebrow, RecordRow, Reveal, Section } from '@/shared/design-system';

/*
 * "What's in the record" (06): o produto como ficha de acervo. Faixa de tinta com o número do registro e uma linha
 * por parte do produto (texto, notas, correções, arquivos, atualizações, amostra).
 */
export function Record() {
  return (
    <Section labelledBy="record-title" inner="grid gap-10 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] lg:gap-20">
      <Reveal>
        <Eyebrow>{record.eyebrow}</Eyebrow>
        <h2 id="record-title" className="mt-5 display text-h1 font-extrabold">
          {record.title}
        </h2>
        <p className="mt-6 max-w-[26rem] text-body-l text-ink-soft">{record.body}</p>
        <img
          src={wornBooksImg}
          alt={record.photoAlt}
          width={1024}
          height={683}
          loading="lazy"
          decoding="async"
          className="mt-8 aspect-[16/9] w-full max-w-[26rem] border border-line object-cover object-[40%_50%] lg:mt-10 lg:aspect-[4/3]"
        />
      </Reveal>
      <Reveal i={1} className="self-start border border-line bg-surface">
        <div className="on-deep flex min-h-14 items-center justify-between gap-4 bg-bg-deep px-4 py-3 text-ink-inverse md:px-6">
          <span aria-hidden className="hidden size-3.5 rounded-pill bg-ink-inverse sm:block" />
          <p className="flex-1 label sm:px-2">{record.head}</p>
          <p className="hidden label md:block">{record.headRight}</p>
          <span aria-hidden className="hidden size-3.5 rounded-pill bg-ink-inverse sm:block" />
        </div>
        <dl className="px-4 pt-6 pb-8 md:px-8">
          {record.rows.map((r) => (
            <RecordRow
              key={r.key}
              k={r.key}
              value={r.value}
              note={r.note}
              className="py-5 max-md:flex max-md:flex-col max-md:gap-1.5 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]"
            />
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

/*
 * Comparação lado a lado (06, assinatura): scan gratuito genérico × edição, em tamanho de leitura (≤ 680 px por
 * coluna). Ordem de leitura linear: primeiro o scan, depois a edição, com rótulos reais (04).
 */
export function Compare() {
  return (
    <Section id="compare" labelledBy="compare-title" className="bg-surface-alt">
      <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>{compare.eyebrow}</Eyebrow>
          <h2 id="compare-title" className="mt-4 display text-h2 font-extrabold">
            {compare.title}
          </h2>
        </div>
        <p className="max-w-[34rem] text-body-m text-ink-soft lg:pt-9">{compare.body}</p>
      </Reveal>

      <div className="mt-10 grid border-t border-line md:grid-cols-2">
        <Reveal i={1} className="py-8 md:pr-10">
          <h3 className="label">{compare.scanLabel}</h3>
          <div className="mt-6 max-w-[42.5rem] font-display text-compare text-ink-soft">
            {compare.scan.map((p, i) => (
              <p key={i} className={cn(i > 0 && 'mt-1', i === 2 && 'mt-6')}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal i={2} className="border-t border-line py-8 md:border-t-0 md:border-l md:pl-10">
          <h3 className="label text-accent-text">{compare.editionLabel}</h3>
          <DiffText paragraphs={compare.edition} className="mt-6 max-w-[42.5rem]" />
          <aside aria-label={compare.noteKey} className="mt-6 flex max-w-[32rem] gap-4 border border-accent px-5 py-4">
            <p className="shrink-0 pt-0.5 label text-accent-text">{compare.noteTag}</p>
            <p className="text-body-s">{compare.note}</p>
          </aside>
        </Reveal>
      </div>

      <Reveal className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
        <ButtonLink href="/sample" variant="secondary">
          {compare.cta}
        </ButtonLink>
        <p className="text-body-s text-ink-soft">{compare.meta}</p>
      </Reveal>
    </Section>
  );
}
