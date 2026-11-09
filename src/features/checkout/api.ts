// O browser só manda a edição e a referência do pedido: preço e credenciais ficam no servidor (server/checkout.mjs).
export const ORDER_KEY = 'pagevault:order';

export type CheckoutResponse = { status?: string; checkout_url?: string; message?: string };
export type SavedOrder = { id: string; edition: string; at: string };

export const newOrderRef = (now = Date.now(), rand = Math.random()) =>
  `PV-${now.toString(36).toUpperCase()}-${Math.floor(100 + rand * 900)}`;

export async function startCheckout(edition: string, ref: string, fetcher: typeof fetch = fetch): Promise<string> {
  const res = await fetcher('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ product: edition, ref }),
  });
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (!res.ok || !data.checkout_url) throw new Error(data.message ?? 'checkout_unavailable');
  return data.checkout_url;
}

export function saveOrder(ref: string, edition: string) {
  try {
    const order: SavedOrder = { id: ref, edition, at: new Date().toISOString() };
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}

export function readOrder(): SavedOrder | null {
  try {
    const raw = window.sessionStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as SavedOrder) : null;
  } catch {
    return null;
  }
}

/** Prazo de reembolso contado da data da compra (06, /thanks). */
export function refundUntil(from: Date, days: number) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
