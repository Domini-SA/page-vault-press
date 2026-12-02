/*
 * Todo o texto do site (en-US). Valores marcados FICTÍCIO substituem os exemplos e itens "em aberto" do Figma
 * (01, 05, 09). Catálogo, anos e preço por edição: src/shared/editions.ts.
 */
import { FEATURED, usd, usdCents } from './editions';

export const BRAND = 'PageVault Press';
export const DOMAIN = 'pagevaultpress.com';
export const TAGLINE = 'Classic books, annotated, with the paper trail in plain sight.';
/** FICTÍCIO: preço por edição (09). Fonte única em editions.ts. */
export const PRICE = usd(FEATURED.price);
export const PRICE_CENTS = usdCents(FEATURED.price);
/** FICTÍCIO: reembolso (09). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: e-mail de contato (06, /access). */
export const CONTACT = 'help@pagevaultpress.com';
/** FICTÍCIO: e-mail das telas de demonstração. */
export const DEMO_EMAIL = 'reader@example.com';

/*
 * FICTÍCIO: números da ficha. O 05 e o 09 dizem que 214 notas, 38 correções, 12 erros de OCR e a versão 1.3 são
 * exemplos do formato, não dados de uma edição pronta.
 */
export const RECORD = {
  id: 'PV-01',
  version: '1.3',
  notes: 214,
  corrections: 38,
  ocrFixed: 12,
  source: 'Lackington, Hughes, Harding, Mavor & Jones, 1818',
};

export const ctaLabel = `Buy this edition · ${PRICE}`;
export const sampleLabel = 'Read chapter 1 free';

export const nav = {
  skip: 'Skip to content',
  brand: BRAND,
  links: [
    { href: '/#editions', label: 'Editions', meta: '04 titles' },
    { href: '/provenance', label: 'Provenance', meta: 'How we check' },
    { href: '/sample', label: 'Free sample', meta: 'Chapter 1' },
  ],
  library: { href: '/access', label: 'My library', meta: 'Buyers' },
  buy: `Buy · ${PRICE}`,
  menu: 'Menu',
  close: 'Close',
};

// Mockup da edição (07): página de rosto de 1818 recomposta em tipografia + e-reader com a mesma página.
export const mockup = {
  scanTitle: 'Frankenstein;',
  scanOr: 'or,',
  scanSub: 'The Modern Prometheus.',
  scanVolumes: 'In three volumes.',
  scanEpigraph: [
    'Did I request thee, Maker, from my clay',
    'To mould me man? Did I solicit thee',
    'From darkness to promote me?——',
  ],
  scanEpigraphSource: 'Paradise Lost.',
  scanVol: 'Vol. I.',
  scanCity: 'London:',
  scanPrinter: ['Printed for', 'Lackington, Hughes, Harding,', 'Mavor, & Jones,', 'Finsbury Square.'],
  scanYear: '1818.',
  caption: 'Title page reset from the 1818 text',
  readerTitle: 'Frankenstein',
  readerSub: 'or, The Modern Prometheus',
  readerBy: 'by Mary Shelley',
  readerNote: 'Published anonymously in 1818. Her name first appears on the 1823 edition. We add it and note why.',
  readerFoot: ['The 1818 text', `PageVault edition v${RECORD.version}`],
  alt: `Two pages side by side: the 1818 title page of Frankenstein, reset in type, and the same page in the PageVault edition ${RECORD.version} on an e-reader.`,
};

export const stamp = { ring: 'First printed · First printed · London · ' };

export const hero = {
  eyebrow: `Edition ${FEATURED.number} · The 1818 text`,
  body: `The text is free. The edition is the work: ${RECORD.notes} notes, ${RECORD.corrections} corrections and a public record of every change.`,
  barsTitle: 'First printed → free to reprint · UK terms',
  barsSr: (from: number, to: number) => `first printed ${from}, free to reprint ${to}`,
  ficha: [
    { key: 'Source edition', value: RECORD.source, note: 'First edition, three volumes.' },
    { key: 'Notes', value: `${RECORD.notes}, keyed to the page`, note: 'Who is who, old words, real places.' },
    { key: 'Corrections', value: `${RECORD.corrections}, each one listed`, note: 'With the reason, in an appendix.' },
    {
      key: 'Latest version',
      value: `${RECORD.version}: We fixed ${RECORD.ocrFixed} OCR errors`,
      note: 'Buyers get it free.',
    },
  ],
};

export const record = {
  eyebrow: `Case ${RECORD.id} · What you get`,
  title: 'What’s in the record',
  body: 'One purchase gives you the files, the notes and every later correction. We keep this record for each edition and show it before you pay.',
  photoAlt: 'Worn nineteenth-century books with frayed cloth spines, leaning on a wooden shelf.',
  head: `PageVault Editions — Record ${RECORD.id}`,
  headRight: `${FEATURED.title} · ${FEATURED.firstPrinted}`,
  rows: [
    {
      key: 'Text',
      value: 'Checked against the 1818 first edition',
      note: 'The 1831 changes appear as side notes, so you can read both.',
    },
    {
      key: 'Notes',
      value: `${RECORD.notes} notes, keyed to the page`,
      note: 'Short, signed with the source we used, never a lecture.',
    },
    {
      key: 'Corrections',
      value: `${RECORD.corrections} corrections, each one listed`,
      note: 'Old reading, new reading and the reason, in an appendix.',
    },
    {
      key: 'Files',
      value: 'EPUB, PDF and Kindle (AZW3)',
      note: 'Reflowable EPUB and Kindle; PDF set for print at A5.',
    },
    {
      key: 'Updates',
      value: 'Free for as long as the edition exists',
      note: 'We email you when the version number changes.',
    },
    { key: 'Sample', value: 'Letters I–IV and chapter 1, free', note: 'No email needed to read it.' },
  ],
};

/*
 * Comparação (06): o começo da Letter I de 1818 (domínio público). À esquerda, como um scan gratuito genérico costuma
 * chegar (erros de OCR reais desse tipo: "tlie", "commencemcnt", "tbe"); à direita, a edição com as marcações.
 */
export type CompareToken = string | { old?: string; new: string; tag: string } | { noted: string; note: string };

export const compare = {
  eyebrow: `Sample · Letter I, ${FEATURED.firstPrinted}`,
  title: 'The same page, side by side',
  body: 'Left: the kind of free scan most sites serve. Right: our edition. Purple marks show what we fixed or explained.',
  scanLabel: 'Generic free scan',
  editionLabel: `PageVault edition ${RECORD.version}`,
  scan: [
    'St. Petersburgh, Dec. 11th, 17—.',
    'TO Mrs. Saville, England.',
    'You will rejoice to hear that no disaster has accompanied tlie commencemcnt of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday ; and my first task is to assure my dear sister of my welfare, and increasing confidence in tbe success of my undertaking.',
  ],
  edition: [
    ['St. ', { noted: 'Petersburgh', note: 'N.1' }, ', Dec. 11th, 17—.'],
    ['TO Mrs. Saville, England.'],
    [
      'You will rejoice to hear that no disaster has accompanied ',
      { old: 'tlie', new: 'the', tag: 'OCR' },
      ' ',
      { old: 'commencemcnt', new: 'commencement', tag: 'OCR' },
      ' of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday; and my first task is to assure my dear sister of my welfare, and increasing confidence in ',
      { old: 'tbe', new: 'the', tag: 'OCR' },
      ' success of my undertaking.',
    ],
  ] satisfies CompareToken[][],
  noteKey: 'N.1 · Letter I',
  noteTag: 'N.1',
  note: '“Petersburgh” is the 1818 spelling. We keep it, and say so, instead of quietly modernising.',
  srOld: 'scan read',
  srNew: 'corrected to',
  srTag: (tag: string) => (tag === 'OCR' ? 'OCR error' : 'fixed'),
  srNote: 'see note',
  cta: sampleLabel,
  meta: 'Letters I–IV and chapter 1 · PDF and EPUB · no email needed',
};

export const who = {
  eyebrow: 'Who it is for',
  title: 'For readers who check the source.',
  rows: [
    { yes: true, text: 'Teachers who need a whole class on the same text and the same page numbers.' },
    { yes: true, text: 'Readers who want notes that explain a word or a place, then get out of the way.' },
    { yes: true, text: 'Writers and students who quote the book and need to cite the edition.' },
    { yes: false, text: 'Anyone who only wants the plain text. It is free, and we link to it on every page.' },
  ],
  yes: 'Yes',
  no: 'No',
};

export const shelf = {
  eyebrow: 'The shelf · Four editions',
  title: 'Each edition keeps its own record',
  photoAlt: 'A row of leather-bound antique books with gilt spines on a wooden shelf.',
  cols: { edition: 'Edition', first: 'First printed', free: 'Free to reprint', price: 'Price' },
  caption: 'Four editions with the year each was first printed and the year it became free to reprint in the UK',
  current: 'You are here',
  buy: (title: string) => `Buy ${title}, ${PRICE}`,
  rule: 'Free to reprint under UK terms: the longer of 42 years from publication or the author’s life plus 7 years, then life plus 50.',
};

export const pricing = {
  eyebrow: 'Price',
  title: ['One edition, one price.', 'Every correction after that is free.'],
  body: 'You pay once, by card, in US dollars. No subscription, no account to keep: your library opens with the email you used.',
  photoAlt: 'An e-reader in an open cover on a pale desk, with reading glasses in front of it.',
  tagLabel: 'Price · One edition',
  tagBody: 'One-time payment, card only. EPUB, PDF and Kindle files, with every future correction free.',
  compactMeta: 'One-time',
  rows: [
    { key: 'Files', value: 'EPUB, PDF and Kindle' },
    { key: 'Apparatus', value: `${RECORD.notes} notes and the corrections list` },
    { key: 'Updates', value: 'Free, emailed when a version changes' },
    { key: 'Refund', value: `${REFUND_DAYS} days, in full` },
  ],
  secure: 'Card only, through the secure 2thx checkout. Price in USD.',
};

export const erratum = {
  eyebrow: `Erratum slip · Refund · ${REFUND_DAYS} days`,
  title: 'If the edition is not what we said, you get your money back.',
  body: `Write to us within ${REFUND_DAYS} days of buying. We refund in full to the card you used, through 2thx. No form, and no need to explain.`,
};

export const faq = {
  eyebrow: 'Questions',
  title: 'Before you buy',
  items: [
    {
      q: 'If the text is free, what am I paying for?',
      a: `The edition: a checked source text, ${RECORD.notes} notes, every correction listed, and free updates when we fix something. The free text stays free, and we link to it.`,
    },
    {
      q: 'Which files do I get?',
      a: 'EPUB for most e-readers and phones, AZW3 for Kindle, and a PDF set for print at A5. Same text and same page references in all three.',
    },
    {
      q: 'How do updates work?',
      a: 'When we fix or add something, the version number goes up and we email you. Open your library with the same email and download the new files. Every version is free for buyers.',
    },
    {
      q: 'Is this the 1818 or the 1831 text?',
      a: 'The 1818 text, checked against the first edition. Where Mary Shelley changed a passage in 1831, the change appears as a side note, so you can read both.',
    },
    {
      q: 'How do I pay?',
      a: `By card, in US dollars, through the secure 2thx checkout. One payment of ${PRICE_CENTS}; no subscription. PageVault Press never sees your card details.`,
    },
    {
      q: 'What if I want a refund?',
      a: `Write to ${CONTACT} within ${REFUND_DAYS} days of buying. We refund in full to the card you used. No form, and no need to explain.`,
    },
  ],
};

export const stickyBar = {
  meta: `${FEATURED.title} · 1818 text`,
  cta: 'Buy this edition',
};

// FICTÍCIO: histórico de versões de exemplo (09).
export const versions = [
  { v: '1.3', text: `We fixed ${RECORD.ocrFixed} OCR errors in Letters III and IV.` },
  { v: '1.2', text: 'Two notes rewritten to be shorter.' },
  { v: '1.0', text: 'First release, checked against the 1818 text.' },
];

export const footer = {
  historyTitle: `Version history · ${FEATURED.title}`,
  historyNote: 'Buyers get every new version free.',
  links: [
    { href: '/#editions', label: 'Editions' },
    { href: '/provenance', label: 'Provenance' },
    { href: '/sample', label: 'Free sample' },
    { href: '/access', label: 'My library' },
    { href: '/refund', label: 'Refund policy' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/terms', label: 'Terms' },
    { href: '/privacy', label: 'Privacy' },
  ],
  copyright: `© 2026 ${BRAND}. Source texts are in the public domain; notes, corrections and design are ours.`,
  payments: `Payments by 2thx · Card only · USD · ${REFUND_DAYS}-day refund`,
};

export const checkout = {
  secure: 'Secure checkout by 2thx',
  back: `Back to ${BRAND}`,
  yourOrder: 'Your order',
  editionLine: (subtitle: string | undefined) =>
    [subtitle, `PageVault edition ${RECORD.version}`].filter(Boolean).join(' · '),
  rows: (firstPrinted: number) => [
    { key: 'Text', value: `The ${firstPrinted} first edition, checked` },
    { key: 'Files', value: 'EPUB, PDF and Kindle' },
    { key: 'Updates', value: 'Free, for as long as the edition exists' },
    { key: 'Refund', value: `${REFUND_DAYS} days, in full` },
  ],
  total: 'Total · USD',
  oneTime: 'One-time',
  summaryToggle: (title: string, price: string) => `Order: ${title} · ${price}`,
  title: 'Pay by card',
  body: 'You type your card on the next page, a secure checkout hosted by 2thx. Your receipt and library link go to the email you enter there.',
  pay: (price: string) => `Pay ${price}`,
  retry: (price: string) => `Try again · ${price}`,
  processing: 'Processing…',
  processingNote: 'Do not close this page. This takes a few seconds.',
  footnote: `Your card details go straight to 2thx. ${BRAND} never sees them. By paying you accept the ${REFUND_DAYS}-day refund policy.`,
  checkLibrary: 'Check my library first',
  declined: {
    title: 'Your card was declined',
    body: 'No money was taken. Try another card, or ask your bank why it was refused.',
  },
  network: {
    title: 'We could not confirm the payment',
    body: 'The connection dropped before 2thx answered. If you were charged, the receipt reaches you within 5 minutes and your library opens with that email. If not, try again.',
  },
};

export const thanks = {
  eyebrow: (ref: string) => `Order ${ref} · Paid`,
  title: 'Thank you. Your edition is ready.',
  body: 'We sent the receipt and a link to your library to the email you used at checkout. The link works on any device, and updates arrive there too.',
  library: 'Open my library',
  download: 'Download the EPUB now',
  receipt: (ref: string) => `Receipt · ${ref}`,
  rows: (title: string, price: string, refundUntil: string) => [
    {
      key: 'Edition',
      value: `${title}, PageVault ${RECORD.version}`,
      note: `The original text, ${RECORD.notes} notes, ${RECORD.corrections} corrections.`,
    },
    { key: 'Paid', value: `${price}, by card`, note: 'Charged by 2thx. Shows as 2THX*PAGEVAULT.' },
    { key: 'Refund', value: `Until ${refundUntil}`, note: 'Write to us; we refund in full.' },
    { key: 'Updates', value: 'Free, by email' },
  ],
  none: {
    eyebrow: 'Order · Not found',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, the receipt email has a link to your library. Nothing on this page means you were charged twice.',
    library: 'Open my library',
    home: 'See the editions',
  },
};

export type LibraryFile = { id: string; kind: string; name: string; size: string };

export const access = {
  signIn: {
    eyebrow: 'My library · Sign in',
    title: 'Open your library',
    body: 'Use the email from your purchase. We send a sign-in link that works for 30 minutes. No password to remember.',
    label: 'Email used at checkout',
    placeholder: 'you@example.com',
    hint: 'We only send the link if this email bought an edition.',
    error: 'Add the full address, like name@example.com.',
    submit: 'Send my link',
    sending: 'Sending…',
    other: 'I paid with a different email',
    otherNote: `Write to ${CONTACT} with your order number (it starts with PV-) and we will move the edition to the right email.`,
    lost: `Lost access? Write to ${CONTACT} with your order number (it starts with PV-).`,
  },
  sent: {
    eyebrow: 'My library · Link sent',
    title: 'Check your email',
    body: 'If that email bought an edition, a sign-in link is on its way. It works once, for 30 minutes.',
    demo: 'Open the demo link',
    other: 'Use another email',
  },
  expired: {
    eyebrow: 'My library · Link expired',
    title: 'That link has expired.',
    body: 'Sign-in links work once, for 30 minutes. Ask for a new one and you are back in.',
    cta: 'Send a new link',
  },
  pending: {
    eyebrow: 'My library · Payment',
    title: 'Your payment is being confirmed.',
    body: 'This usually takes under a minute. Your edition appears here on its own.',
    checking: 'Checking with 2thx…',
  },
  library: {
    eyebrow: (email: string) => `Library · ${email}`,
    title: 'Your editions',
    signOut: 'Sign out',
    recordHead: (id: string, title: string) => `Record ${id} · ${title}`,
    version: (v: string) => `Version ${v}`,
    files: 'Files',
    download: 'Download',
    downloadA11y: (kind: string, name: string) => `Download ${kind}, ${name}`,
    starting: 'Starting…',
    done: 'Downloaded',
    retry: 'Try again',
    failNote: `The download didn’t start. Check your connection and try again, or write to ${CONTACT}.`,
    preparing: 'Preparing',
    preparingMeta: 'Preparing…',
    preparingNote:
      'We are preparing your files. It usually takes under a minute, and we email you when they are ready. You can leave this page.',
    // FICTÍCIO: nomes e tamanhos dos arquivos.
    items: [
      { id: 'epub', kind: 'EPUB', name: `frankenstein-pagevault-${RECORD.version}.epub`, size: '1.2 MB' },
      { id: 'pdf', kind: 'PDF · A5, for print', name: `frankenstein-pagevault-${RECORD.version}.pdf`, size: '3.4 MB' },
      { id: 'azw3', kind: 'Kindle · AZW3', name: `frankenstein-pagevault-${RECORD.version}.azw3`, size: '1.4 MB' },
    ] satisfies LibraryFile[],
    changedTitle: `What changed in ${RECORD.version}`,
    changed: `We fixed ${RECORD.ocrFixed} OCR errors in Letters III and IV. Your files above already include it.`,
    history: 'Full version history',
    other:
      'Bought another edition with a different email? Open it from that email’s link; libraries are kept per email.',
  },
};

export const sample = {
  eyebrow: 'Free sample · No email',
  title: 'Read Letters I–IV and chapter 1',
  body: `The opening of ${FEATURED.title}, from our edition ${RECORD.version}: the checked 1818 text, the notes and the correction marks, exactly as buyers get them.`,
  files: [
    {
      id: 'pdf',
      kind: 'PDF · A5',
      name: 'frankenstein-sample.pdf',
      size: '0.1 MB',
      href: '/samples/frankenstein-sample.pdf',
    },
    {
      id: 'epub',
      kind: 'EPUB',
      name: 'frankenstein-sample.epub',
      size: '0.1 MB',
      href: '/samples/frankenstein-sample.epub',
    },
  ],
  download: 'Download',
  downloadA11y: (kind: string) => `Download the free sample, ${kind}`,
  failTitle: 'The sample didn’t download',
  failBody: 'Try again, or open the file directly. It is the same file.',
  retry: 'Try again',
  direct: 'Open the PDF directly',
  then: 'Liked it?',
  thenBody: 'The full edition keeps going the same way, to the last page.',
};

export const provenance = {
  eyebrow: 'Provenance · How we check',
  title: 'Where each text comes from, and what we changed',
  body: 'Every edition carries a record. This page explains how we fill it in, so you can check our work instead of trusting it.',
  photoAlt: 'An open reference book on a dark desk, with a magnifying glass and a fountain pen resting on the page.',
  rows: [
    {
      key: 'Source edition',
      value: 'We name the printing we followed',
      note: 'Publisher, year and volume. For Frankenstein that is the 1818 first edition, in three volumes.',
    },
    {
      key: 'Checking',
      value: 'Read against the source, line by line',
      note: 'A transcription is compared with page images of the source edition before anything else happens.',
    },
    {
      key: 'Corrections',
      value: 'Each one listed, with the reason',
      note: 'Old reading, new reading and why, in an appendix. Old spellings stay, and a note says so.',
    },
    {
      key: 'Notes',
      value: 'Short, keyed to the page, signed with a source',
      note: 'Who is who, what a word meant then, which places are real. Never a lecture.',
    },
    {
      key: 'Versions',
      value: 'A public history, in plain words',
      note: 'When we fix something, the version number goes up and buyers get the new files free.',
    },
    {
      key: 'Public domain',
      value: 'Free to reprint before we touch it',
      note: shelf.rule,
    },
  ],
  versionsTitle: `Version history · ${FEATURED.title}`,
  cta: 'See the four editions',
};

export const notFound = {
  eyebrow: 'Shelf mark 404 · Not in the catalogue',
  title: 'This page is not in the record.',
  body: 'It was moved, renamed, or never existed. The editions and the free sample are where they always are.',
  editions: 'See the four editions',
  sample: sampleLabel,
  requested: 'Requested',
  requestedNote: (nearest: string | null) =>
    nearest ? 'Spelling? We have a page close to this.' : 'No page close to this.',
  status: 'Status',
  statusValue: 'Not found',
  statusNote: 'No edition or page uses this address.',
  nearest: 'Nearest',
  nearestNone: '/',
  nearestNoneNote: 'The home page, with all four editions.',
  routes: {
    '/': 'The home page, with all four editions.',
    '/editions/frankenstein': `The 1818 text, version ${RECORD.version}.`,
    '/sample': 'Letters I–IV and chapter 1, free.',
    '/provenance': 'How we choose and correct the texts.',
    '/access': 'Your library, with the email you used.',
    '/checkout': 'Buy an edition, by card.',
  } as Record<string, string>,
  bar: ['1818', '404'],
  barNote: 'Every edition has a start and an end year. This address only has an error code.',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 9, 2026';

// FICTÍCIO: textos legais-modelo; revisão jurídica pendente antes de publicar (09).
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `A digital edition: the source text as we checked it, our notes, the corrections list and the files (EPUB, PDF and Kindle), for a one-time ${PRICE} (USD) per edition, with every later version of that edition free.`,
      },
      {
        h: 'What stays free',
        p: 'The source texts are in the public domain. Our notes, corrections, typesetting and design are ours; please don’t resell or share the edition files publicly.',
      },
      {
        h: 'Payment',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and your order, to deliver the files, send the receipt and tell you when a new version is out. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'Cookies and analytics',
        p: 'We use only what is needed to keep you signed in to your library. No advertising cookies and no third-party trackers.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund policy`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Write to ${CONTACT} within ${REFUND_DAYS} days of buying, from the email you used at checkout. No form, and no need to explain.`,
      },
      {
        h: 'What happens next',
        p: `We refund the full ${PRICE} to the same card, through 2thx. Banks usually show it within 5 to 10 business days.`,
      },
    ],
  },
  '/contact': {
    eyebrow: 'Contact',
    title: 'Write to us',
    updated: `We answer within two business days · ${CONTACT}`,
    sections: [
      { h: 'Orders and refunds', p: `${CONTACT}. Include your order number; it starts with PV-.` },
      {
        h: 'Errors in an edition',
        p: 'Found a typo or a wrong note? Tell us the edition, the version and the page. If we fix it, it goes into the next version and the version history.',
      },
    ],
  },
};
