import { mockup } from '@/shared/content';

import { cn } from '../cn';

/*
 * Mockup da edição (07): página de rosto de 1818 recomposta em tipografia (tons de cinza, até a digitalização com
 * licença — 09) ao lado do e-reader com a mesma página na edição. Legenda obrigatória. Tamanhos em cqw: o par
 * escala inteiro com a coluna, sem imagem.
 */
export function EditionMockup({ className, caption = true }: { className?: string; caption?: boolean }) {
  return (
    <figure className={cn('@container', className)}>
      <div role="img" aria-label={mockup.alt} className="grid grid-cols-[1.08fr_1fr] items-stretch gap-[4.5cqw]">
        <ScanPage />
        <Reader />
      </div>
      {caption && <figcaption className="mt-2 label">{mockup.caption}</figcaption>}
    </figure>
  );
}

function ScanPage() {
  return (
    <div
      aria-hidden
      className="flex aspect-[256/396] flex-col items-center border border-ink-soft bg-scan px-[3cqw] py-[5cqw] text-center font-display text-ink uppercase"
    >
      <p className="text-[4.1cqw] leading-none font-semibold tracking-[0.04em]">{mockup.scanTitle}</p>
      <p className="mt-[2cqw] text-[1.6cqw] tracking-[0.1em]">{mockup.scanOr}</p>
      <p className="mt-[1cqw] text-[2.4cqw] tracking-[0.05em]">{mockup.scanSub}</p>
      <p className="mt-[7cqw] text-[1.55cqw] tracking-[0.12em]">{mockup.scanVolumes}</p>
      <div className="mt-[6cqw] text-[1.45cqw] leading-snug normal-case italic">
        {mockup.scanEpigraph.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <p className="mt-[0.8cqw] text-[1.3cqw] tracking-[0.1em]">{mockup.scanEpigraphSource}</p>
      <p className="mt-[7.5cqw] text-[1.9cqw] font-semibold tracking-[0.08em]">{mockup.scanVol}</p>
      <p className="mt-auto text-[1.9cqw] normal-case italic">{mockup.scanCity}</p>
      <div className="mt-[1.4cqw] text-[1.3cqw] leading-[1.45] tracking-[0.06em]">
        {mockup.scanPrinter.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <p className="mt-[1.6cqw] text-[1.7cqw]">{mockup.scanYear}</p>
    </div>
  );
}

function Reader() {
  return (
    <div aria-hidden className="flex rounded-[2.6cqw] bg-ink p-[1.6cqw]">
      <div className="flex flex-1 flex-col rounded-[0.8cqw] bg-surface px-[3.6cqw] py-[5cqw]">
        <p className="font-display text-[5cqw] leading-none font-bold">{mockup.readerTitle}</p>
        <p className="mt-[2cqw] font-display text-[2.2cqw]">{mockup.readerSub}</p>
        <p className="mt-[1.6cqw] self-start bg-accent px-[1.2cqw] py-[0.5cqw] text-[2.1cqw] text-ink-inverse">
          {mockup.readerBy}
        </p>
        <p className="mt-[16cqw] text-[2.1cqw] leading-[1.5]">{mockup.readerNote}</p>
        <div className="mt-auto font-mono text-[1.55cqw] leading-[1.5] uppercase">
          {mockup.readerFoot.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
