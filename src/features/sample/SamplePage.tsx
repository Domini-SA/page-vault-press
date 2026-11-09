import { motion } from 'motion/react';
import { useState } from 'react';

import { ctaLabel, sample } from '@/shared/content';
import {
  ArrowLink,
  Button,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  DownloadIcon,
  EditionMockup,
  Eyebrow,
  WarningIcon,
} from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /sample (04): Letters I–IV e capítulo 1 grátis, sem cadastro. Download direto do arquivo. Estado de falha (04,
 * "Amostra falhou"): botão de nova tentativa e link direto para o arquivo. Demonstração: /sample?sample=fail.
 */
export function SamplePage() {
  const { search } = useLocation();
  const fail = search.get('sample') === 'fail';

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] py-12 md:py-20')}>
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-20"
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow accent>{sample.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 max-w-[40rem] display text-h1 font-extrabold">
            {sample.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[36rem] text-body-l text-ink-soft">
            {sample.body}
          </motion.p>
          <motion.ul variants={cascadeItem} className="mt-8 max-w-[40rem] border-t border-line">
            {sample.files.map((f) => (
              <li key={f.id} className="border-b border-line">
                <SampleRow file={f} fail={fail} />
              </li>
            ))}
          </motion.ul>
          <motion.div variants={cascadeItem} className="mt-12 max-w-[40rem] border-t border-line pt-6">
            <p className="display text-h3 font-semibold">{sample.then}</p>
            <p className="mt-2 text-body-m text-ink-soft">{sample.thenBody}</p>
            <ButtonLink href="/checkout" className="mt-5">
              {ctaLabel}
            </ButtonLink>
          </motion.div>
        </div>
        <motion.div variants={cascadeItem} className="self-start">
          <EditionMockup />
        </motion.div>
      </motion.div>
    </main>
  );
}

type SampleFile = (typeof sample.files)[number];

function SampleRow({ file, fail }: { file: SampleFile; fail: boolean }) {
  const [status, setStatus] = useState<'idle' | 'done' | 'failed'>('idle');
  const start = () => {
    if (fail && status !== 'failed') {
      setStatus('failed');
      return;
    }
    // Download de verdade: o navegador baixa o arquivo estático.
    const a = Object.assign(document.createElement('a'), { href: file.href, download: file.name });
    a.click();
    setStatus('done');
  };

  return (
    <div className="py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="label">{file.kind}</p>
          <p className="mt-1 text-body-m">
            {file.name} · {file.size}
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={start}
          aria-label={sample.downloadA11y(file.kind)}
          className="w-full sm:w-auto sm:min-w-[9rem]"
        >
          {status === 'done' ? <CheckIcon className="size-4" /> : <DownloadIcon className="size-4" />}
          {status === 'failed' ? sample.retry : sample.download}
        </Button>
      </div>
      {status === 'failed' && (
        <div role="alert" className="mt-3 flex gap-3 border border-error bg-error-surface p-4">
          <WarningIcon className="mt-0.5 text-error" />
          <div>
            <p className="text-body-m font-medium text-error">{sample.failTitle}</p>
            <p className="mt-1 text-body-s text-error">{sample.failBody}</p>
            <ArrowLink href={file.href} download className="text-error">
              {sample.direct}
            </ArrowLink>
          </div>
        </div>
      )}
    </div>
  );
}
