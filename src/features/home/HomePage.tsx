import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Hero } from './sections/Hero';
import { Erratum, Faq, Pricing } from './sections/Offer';
import { Compare, Record } from './sections/Proof';
import { Shelf, Who } from './sections/Shelf';

// Ordem do 06: herói · o que vem · lado a lado · para quem é · estante · preço · errata do reembolso · FAQ.
export function HomePage() {
  return (
    <>
      <main id="content">
        <Hero />
        <Record />
        <Compare />
        <Who />
        <Shelf />
        <Pricing />
        <Erratum />
        <Faq />
      </main>
      <StickyBuyBar />
    </>
  );
}
