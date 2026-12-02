import shelfImg from '@/assets/photos/shelf-leather-spines.jpg';
import { PRICE, shelf, who } from '@/shared/content';
import { AXIS, EDITIONS, FEATURED, freeToReprint } from '@/shared/editions';
import { cn, container, Eyebrow, Reveal, Rule, Stamp, VigenciaBar } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** "Para quem é" (06): seção em tinta, linhas Yes/No em Piazzolla e o carimbo de 1818 ampliado, cortado pela borda. */
export function Who() {
  return (
    <section aria-labelledby="who-title" className="on-deep relative overflow-hidden bg-bg-deep text-ink-inverse">
      <div className={cn(container, 'relative py-16 md:py-24')}>
        <Stamp
          year={FEATURED.firstPrinted}
          className="absolute -top-6 -right-10 size-32 md:top-1/2 md:-right-24 md:size-[26rem] md:-translate-y-1/2 lg:right-[-4rem]"
        />
        <Reveal>
          <Eyebrow>{who.eyebrow}</Eyebrow>
          <h2 id="who-title" className="mt-4 max-w-[60%] display text-h2 font-extrabold md:max-w-none">
            {who.title}
          </h2>
        </Reveal>
        <ul className="relative mt-10 max-w-[58rem] border-t border-line-inverse md:w-[65%]">
          {who.rows.map((r, i) => (
            <Reveal
              as="li"
              i={i}
              key={r.text}
              className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-b border-line-inverse py-5 md:grid-cols-[7.5rem_minmax(0,1fr)]"
            >
              <span className="pt-1.5 label">{r.yes ? who.yes : who.no}</span>
              <span className="font-display text-who">{r.text}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/*
 * Estante (06): as quatro edições em eixo 1800–2000. Tabela de verdade (cabeçalhos, caption); a barra é visual e o
 * ano está nas células. Hover na linha destaca a barra. A edição desta página fica marcada.
 */
export function Shelf() {
  return (
    <section id="editions" aria-labelledby="shelf-title" className="relative">
      <Rule className="absolute inset-x-0 top-0" />
      <div className={cn(container, 'py-16 md:py-24')}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:items-end lg:gap-16">
          <Reveal>
            <Eyebrow>{shelf.eyebrow}</Eyebrow>
            <h2 id="shelf-title" className="mt-4 display text-h2 font-extrabold">
              {shelf.title}
            </h2>
          </Reveal>
          <Reveal i={1}>
            <img
              src={shelfImg}
              alt={shelf.photoAlt}
              width={1024}
              height={545}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full border border-line object-cover sm:aspect-[2/1]"
            />
          </Reveal>
        </div>
        <Reveal i={1} className="mt-10">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">{shelf.caption}</caption>
            <thead>
              <tr className="border-b border-line align-bottom">
                <th scope="col" className="pb-3 label font-medium md:w-[28%]">
                  {shelf.cols.edition}
                </th>
                <th scope="col" className="hidden pb-3 label font-medium md:table-cell md:w-[11%]">
                  {shelf.cols.first}
                </th>
                <th scope="col" className="hidden pb-3 label font-medium md:table-cell md:w-[12%]">
                  {shelf.cols.free}
                </th>
                <th scope="col" className="w-24 pb-3 text-right label font-medium md:w-[10%] md:text-left">
                  {shelf.cols.price}
                </th>
                <th scope="col" className="hidden pb-3 md:table-cell">
                  <span className="flex justify-between label font-medium" aria-hidden>
                    <span>{AXIS.from}</span>
                    <span>{AXIS.to}</span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {EDITIONS.map((e, i) => {
                const free = freeToReprint(e.firstPrinted, e.authorDied);
                const here = e.slug === FEATURED.slug;
                return (
                  <tr
                    key={e.slug}
                    className={cn(
                      'group border-b border-line transition-colors duration-(--motion-duration-fast) hover:bg-surface-alt',
                      here && 'bg-surface-alt',
                    )}
                  >
                    <th scope="row" className="py-4 pr-4 align-middle font-normal md:py-6">
                      <Link
                        href={`/checkout?edition=${e.slug}`}
                        className="inline-flex min-h-11 items-center font-display text-h3 font-normal underline-offset-4 hover:underline"
                      >
                        {e.title}
                        <span className="sr-only">
                          {here ? ` (${shelf.current})` : ''}, {shelf.buy(e.title)}
                        </span>
                      </Link>
                      <VigenciaBar
                        span={{ from: e.firstPrinted, to: free }}
                        index={i}
                        compact
                        active={here}
                        className="mt-2 md:hidden"
                      />
                    </th>
                    <td className="hidden font-mono text-record md:table-cell">{e.firstPrinted}</td>
                    <td className="hidden font-mono text-record md:table-cell">{free}</td>
                    <td className="text-right font-mono text-record md:text-left">{PRICE}</td>
                    <td className="hidden md:table-cell">
                      <VigenciaBar span={{ from: e.firstPrinted, to: free }} index={i} active={here} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-4 max-w-[48rem] text-body-s text-ink-soft">{shelf.rule}</p>
        </Reveal>
      </div>
    </section>
  );
}
