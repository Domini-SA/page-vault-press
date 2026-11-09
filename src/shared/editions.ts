/*
 * As quatro edições do catálogo de lançamento (01, 09). FICTÍCIO: catálogo, ordem e preço aguardam o cliente (09).
 * Datas de publicação e de morte dos autores são reais; o ano "free to reprint" sai da regra abaixo.
 */

export type Edition = {
  slug: string;
  number: string;
  title: string;
  subtitle?: string;
  author: string;
  firstPrinted: number;
  authorDied: number;
  /** FICTÍCIO: preço por edição (09). Manter em sincronia com PRICES em server/checkout.mjs. */
  price: number;
};

/**
 * Ano em que a obra ficou livre para reimpressão no Reino Unido (09, "Domínio público"):
 * Lei de 1842 — o maior entre 42 anos da publicação e vida + 7. Se esse prazo ainda corria quando a lei de 1911
 * entrou em vigor (1912), passou a valer vida + 50, livre no ano seguinte ao fim do 50º ano.
 * FICTÍCIO até a revisão jurídica obra a obra (09).
 */
export function freeToReprint(firstPrinted: number, authorDied: number) {
  const act1842 = Math.max(firstPrinted + 42, authorDied + 7);
  return act1842 > 1912 ? authorDied + 51 : act1842;
}

export const EDITIONS: Edition[] = [
  {
    slug: 'frankenstein',
    number: '01',
    title: 'Frankenstein',
    subtitle: 'or, The Modern Prometheus',
    author: 'Mary Shelley',
    firstPrinted: 1818,
    authorDied: 1851,
    price: 14,
  },
  {
    slug: 'pride-and-prejudice',
    number: '02',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    firstPrinted: 1813,
    authorDied: 1817,
    price: 14,
  },
  {
    slug: 'moby-dick',
    number: '03',
    title: 'Moby-Dick',
    subtitle: 'or, The Whale',
    author: 'Herman Melville',
    firstPrinted: 1851,
    authorDied: 1891,
    price: 14,
  },
  {
    slug: 'dracula',
    number: '04',
    title: 'Dracula',
    author: 'Bram Stoker',
    firstPrinted: 1897,
    authorDied: 1912,
    price: 14,
  },
];

/** Ordem das barras do herói (06): por ano de publicação. */
export const BY_YEAR = [...EDITIONS].sort((a, b) => a.firstPrinted - b.firstPrinted);

export const FEATURED = EDITIONS[0]!;

export const editionBySlug = (slug: string | null | undefined) => EDITIONS.find((e) => e.slug === slug);

export const usd = (n: number) => `US$${n}`;
export const usdCents = (n: number) => `US$${n.toFixed(2)}`;

// Eixo das barras de vigência (06): 1800 → 2000.
export const AXIS = { from: 1800, to: 2000, ticks: [1800, 1850, 1900, 1950, 2000] };
export const axisPct = (year: number) => ((year - AXIS.from) / (AXIS.to - AXIS.from)) * 100;
