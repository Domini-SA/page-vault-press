import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ProvenancePage } from '@/features/provenance/ProvenancePage';
import { SamplePage } from '@/features/sample/SamplePage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { BRAND, legal, nav, notFound } from '@/shared/content';
import { editionBySlug, FEATURED } from '@/shared/editions';
import { pageVariants } from '@/shared/motion/tokens';
import { navigate, usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const TITLES: Record<string, string> = {
  '/': `${FEATURED.title}, the 1818 text, annotated · ${BRAND}`,
  '/sample': `Free sample: Letters I–IV and chapter 1 · ${BRAND}`,
  '/provenance': `Provenance: how we check the texts · ${BRAND}`,
  '/checkout': `Checkout · ${BRAND}`,
  '/thanks': `Thank you · ${BRAND}`,
  '/access': `Your library · ${BRAND}`,
};

/** Endereços que o 404 pode sugerir, com a descrição da linha "Nearest". */
const KNOWN: Record<string, string> = {
  ...notFound.routes,
  ...Object.fromEntries(Object.entries(legal).map(([p, d]) => [p, d.title])),
};

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/sample') return <SamplePage />;
  if (path === '/provenance') return <ProvenancePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  return <NotFoundPage known={KNOWN} />;
}

/*
 * /editions e /editions/<obra> (sitemap 04) ainda não têm tela própria no 06: a home é a página do Frankenstein e a
 * estante fica em /#editions. Os endereços existem e levam para lá.
 */
function redirectFor(path: string) {
  if (path === '/editions') return '/#editions';
  const m = /^\/editions\/([a-z-]+)$/.exec(path);
  if (!m) return null;
  if (m[1] === FEATURED.slug) return '/';
  return editionBySlug(m[1]) ? '/#editions' : null;
}

export function App() {
  const path = usePathname();
  // O checkout é uma tela de foco: só a barra "Secure checkout by 2thx", sem nav nem rodapé (06).
  const focus = path === '/checkout';
  const redirect = redirectFor(path);

  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
  }, [redirect]);

  useEffect(() => {
    document.title = TITLES[path] ?? (legal[path] ? `${legal[path].eyebrow} · ${BRAND}` : `Page not found · ${BRAND}`);
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    const known = Boolean(TITLES[path] || legal[path]);
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!known) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Âncora (/#editions, /provenance#versions): rola até a seção depois que a página entra.
    if (window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  if (redirect) return null;

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-bold focus:text-ink-inverse"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
