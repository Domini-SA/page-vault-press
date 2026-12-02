import { motion } from 'motion/react';

import magnifierImg from '@/assets/photos/magnifier-open-book.jpg';
import { provenance, versions } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, RecordRow } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

/*
 * /provenance (04): como escolhemos e corrigimos os textos. Não tem tela no 06; segue a ficha da direção C — linhas
 * de registro e o histórico de versões em linguagem de leitor.
 */
export function ProvenancePage() {
  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] py-12 md:py-20')}>
      <motion.div variants={cascade} initial="hidden" animate="shown" className="max-w-[60rem]">
        <motion.div variants={cascadeItem}>
          <Eyebrow>{provenance.eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-4 display text-h1 font-extrabold">
          {provenance.title}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-5 max-w-[40rem] text-body-l text-ink-soft">
          {provenance.body}
        </motion.p>
        <motion.img
          variants={cascadeItem}
          src={magnifierImg}
          alt={provenance.photoAlt}
          width={1024}
          height={683}
          decoding="async"
          className="mt-10 aspect-[16/9] w-full border border-line object-cover object-[40%_80%] md:aspect-[21/9]"
          fetchPriority="high"
        />
        <motion.dl variants={cascadeItem} className="mt-10 border-b border-line">
          {provenance.rows.map((r) => (
            <RecordRow
              key={r.key}
              k={r.key}
              value={r.value}
              note={r.note}
              className="py-5 max-md:flex max-md:flex-col max-md:gap-1.5 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]"
            />
          ))}
        </motion.dl>
        <motion.section variants={cascadeItem} id="versions" aria-labelledby="versions-title" className="mt-14">
          <h2 id="versions-title" className="label">
            {provenance.versionsTitle}
          </h2>
          <ol className="mt-3 border-t border-line">
            {versions.map((v) => (
              <li key={v.v} className="flex gap-6 border-b border-line py-4">
                <span className="font-mono text-record font-medium">{v.v}</span>
                <span className="text-body-m">{v.text}</span>
              </li>
            ))}
          </ol>
        </motion.section>
        <motion.div variants={cascadeItem} className="mt-10">
          <ButtonLink href="/#editions">{provenance.cta}</ButtonLink>
        </motion.div>
      </motion.div>
    </main>
  );
}
