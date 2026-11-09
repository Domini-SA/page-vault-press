import { axisPct, EDITIONS, editionBySlug, freeToReprint } from './editions';

describe('regra britânica de reimpressão', () => {
  it('bate com os anos das barras do 06', () => {
    const years = Object.fromEntries(EDITIONS.map((e) => [e.slug, freeToReprint(e.firstPrinted, e.authorDied)]));
    expect(years).toEqual({ frankenstein: 1860, 'pride-and-prejudice': 1855, 'moby-dick': 1898, dracula: 1963 });
  });

  it('usa vida + 7 quando é o prazo maior', () => {
    expect(freeToReprint(1851, 1891)).toBe(1898);
  });

  it('passa para vida + 50 quando o prazo de 1842 ainda corria em 1912', () => {
    expect(freeToReprint(1897, 1912)).toBe(1963);
  });
});

describe('catálogo', () => {
  it('acha a edição pelo slug e recusa o resto', () => {
    expect(editionBySlug('dracula')?.title).toBe('Dracula');
    expect(editionBySlug('ulysses')).toBeUndefined();
    expect(editionBySlug(null)).toBeUndefined();
  });

  it('posiciona os anos no eixo 1800–2000', () => {
    expect(axisPct(1800)).toBe(0);
    expect(axisPct(1900)).toBe(50);
    expect(axisPct(2000)).toBe(100);
  });
});
