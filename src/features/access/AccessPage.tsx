import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { access, DEMO_EMAIL, RECORD, type LibraryFile } from '@/shared/content';
import { FEATURED } from '@/shared/editions';
import {
  ArrowIcon,
  ArrowLink,
  Button,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  DownloadIcon,
  EditionMockup,
  Eyebrow,
  Field,
  Spinner,
  WarningIcon,
} from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'pending' | 'library';

/**
 * /access (06): ficha branca sobre papel pautado para entrar com o e-mail da compra (link de 30 min, sem senha) e a
 * biblioteca "Your editions". Demonstração por URL: ?token=demo · ?token=expired · ?order=pending ·
 * ?files=preparing · ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL.
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? DEMO_EMAIL);
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'pending';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.fast } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && (
          <Card eyebrow={access.sent.eyebrow} title={access.sent.title} body={<p role="status">{access.sent.body}</p>}>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
              <Button variant="secondary" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </div>
          </Card>
        )}
        {view === 'expired' && (
          <Card
            eyebrow={access.expired.eyebrow}
            title={access.expired.title}
            body={<p role="status">{access.expired.body}</p>}
          >
            <ButtonLink href="/access" className="mt-6 w-full">
              {access.expired.cta}
            </ButtonLink>
          </Card>
        )}
        {view === 'pending' && <Pending />}
        {view === 'library' && current && (
          <Library
            session={current}
            preparing={search.get('files') === 'preparing'}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Ficha branca centralizada (560 px) sobre papel pautado (06). Abaixo de 768 ocupa a largura menos 20 px. */
function Card({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: ReactNode;
  children?: ReactNode;
}) {
  return (
    <main id="content" className="flex min-h-[calc(100svh-4rem)] items-start justify-center ruled px-5 py-10 md:py-16">
      <motion.div
        className="w-full max-w-[35rem] border border-line bg-surface px-5 py-7 md:px-7 md:py-8"
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <motion.div variants={cascadeItem}>
          <Eyebrow accent>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-3 display text-h2 font-extrabold">
          {title}
        </motion.h1>
        <motion.div variants={cascadeItem} className="mt-3 text-body-m text-ink-soft">
          {body}
        </motion.div>
        {children && <motion.div variants={cascadeItem}>{children}</motion.div>}
      </motion.div>
    </main>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [other, setOther] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Mesma resposta para e-mail com ou sem compra: não revela quem comprou.
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <Card eyebrow={access.signIn.eyebrow} title={access.signIn.title} body={<p>{access.signIn.body}</p>}>
      <form noValidate onSubmit={submit} className="mt-6">
        <Field
          inputRef={input}
          label={access.signIn.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.signIn.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          readOnly={sending}
          hint={access.signIn.hint}
          error={error}
        />
        <Button type="submit" loading={sending} className="mt-5 w-full">
          {sending ? access.signIn.sending : access.signIn.submit}
        </Button>
      </form>
      <button
        type="button"
        aria-expanded={other}
        aria-controls="other-email"
        onClick={() => setOther((o) => !o)}
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-body-m font-medium underline-offset-[5px] hover:text-accent-text hover:underline"
      >
        {access.signIn.other}
        <ArrowIcon className={cn('transition-transform', other && 'rotate-90')} />
      </button>
      {other && (
        <p id="other-email" className="mt-1 text-body-s text-ink-soft">
          {access.signIn.otherNote}
        </p>
      )}
      <p className="mt-6 text-body-s text-ink-soft">{access.signIn.lost}</p>
    </Card>
  );
}

// Demonstração: depois de 8 s o pagamento "confirma" e a biblioteca abre.
function Pending() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? DEMO_EMAIL);
      navigate('/access', { replace: true });
    }, 8_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Card
      eyebrow={access.pending.eyebrow}
      title={access.pending.title}
      body={
        <>
          <p role="status">{access.pending.body}</p>
          <p className="mt-5 flex items-center gap-3 text-body-s text-ink">
            <Spinner />
            {access.pending.checking}
          </p>
        </>
      }
    />
  );
}

function Library({
  session,
  onSignOut,
  preparing: preparingAtStart,
  fail,
}: {
  session: Session;
  onSignOut: () => void;
  preparing: boolean;
  fail: boolean;
}) {
  const [preparing, setPreparing] = useState(preparingAtStart);
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] pt-10 pb-16 md:pt-14 md:pb-24')}>
      <motion.div variants={cascade} initial="hidden" animate="shown">
        <motion.div variants={cascadeItem} className="flex flex-wrap items-center justify-between gap-x-6">
          <Eyebrow>{access.library.eyebrow(session.email)}</Eyebrow>
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-11 text-body-s font-medium underline-offset-4 hover:underline"
          >
            {access.library.signOut}
          </button>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-3 display text-h1 font-extrabold">
          {access.library.title}
        </motion.h1>

        <div aria-live="polite">
          <AnimatePresence initial={false}>
            {preparing && (
              <motion.p
                className="mt-6 flex items-center gap-3 overflow-hidden border border-accent bg-surface-alt px-4 py-4 text-body-m"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.standard }}
              >
                <Spinner />
                {access.library.preparingNote}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <motion.section
          variants={cascadeItem}
          aria-labelledby="record-pv01"
          className="mt-6 border border-line bg-surface"
        >
          <div className="on-deep flex items-center justify-between gap-4 bg-bg-deep px-5 py-3.5 text-ink-inverse">
            <h2 id="record-pv01" className="label">
              {access.library.recordHead(RECORD.id, FEATURED.title)}
            </h2>
            <p className="label">{access.library.version(RECORD.version)}</p>
          </div>
          <div className="grid gap-8 p-5 md:p-7 lg:grid-cols-[minmax(0,16.5rem)_minmax(0,1fr)] lg:gap-10">
            <EditionMockup className="max-w-[20rem] md:max-w-[16.5rem]" />
            <div>
              <h3 className="label">{access.library.files}</h3>
              <ul className="mt-3 border-t border-line">
                {access.library.items.map((f) => (
                  <li key={f.id} className="border-b border-line">
                    <FileRow file={f} preparing={preparing} fail={fail} />
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 label text-accent-text">{access.library.changedTitle}</h3>
              <p className="mt-2 text-body-m">{access.library.changed}</p>
              <ArrowLink href="/provenance#versions" className="mt-2">
                {access.library.history}
              </ArrowLink>
            </div>
          </div>
        </motion.section>
        <motion.p variants={cascadeItem} className="mt-6 text-body-s text-ink-soft">
          {access.library.other}
        </motion.p>
      </motion.div>
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Arquivo da biblioteca (06): tipo em mono, nome e tamanho, botão "Download" em contorno ou "Preparing". */
function FileRow({ file, preparing, fail }: { file: LibraryFile; preparing: boolean; fail: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const label = {
    idle: access.library.download,
    starting: access.library.starting,
    done: access.library.done,
    failed: access.library.retry,
  }[status];

  return (
    <div className="py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p className="label">{file.kind}</p>
          <p className="mt-1 text-body-m break-words">
            {preparing ? access.library.preparingMeta : `${file.name} · ${file.size}`}
          </p>
        </div>
        {preparing ? (
          <p className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 border-2 border-line px-5 text-body-m font-bold sm:min-w-[8.5rem]">
            <Spinner />
            {access.library.preparing}
          </p>
        ) : (
          <Button
            variant="secondary"
            onClick={run}
            loading={status === 'starting'}
            aria-label={`${access.library.downloadA11y(file.kind, file.name)}${status !== 'idle' ? ` — ${label}` : ''}`}
            className={cn('w-full sm:w-auto sm:min-w-[8.5rem]', status === 'failed' && 'border-error text-error')}
          >
            {status === 'idle' && <DownloadIcon className="size-4" />}
            {status === 'done' && <CheckIcon className="size-4" />}
            {status === 'failed' && <WarningIcon className="size-4" />}
            {label}
          </Button>
        )}
      </div>
      {status === 'failed' && (
        <p role="alert" className="mt-3 text-body-s text-error">
          {access.library.failNote}
        </p>
      )}
    </div>
  );
}
