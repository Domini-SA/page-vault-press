import { newOrderRef, refundUntil, startCheckout } from './api';

const reply = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe('checkout hospedado', () => {
  it('gera a referência do pedido com o prefixo PV-', () => {
    expect(newOrderRef(0, 0)).toBe('PV-0-100');
    expect(newOrderRef(1_000_000, 0.999)).toMatch(/^PV-LFLS-999$/);
  });

  it('manda só a edição e a referência e devolve a checkout_url', async () => {
    let sent: RequestInit | undefined;
    const fetcher = (async (_url: string, init?: RequestInit) => {
      sent = init;
      return new Response(JSON.stringify({ status: 'ok', checkout_url: 'https://pay.example/x' }), { status: 200 });
    }) as unknown as typeof fetch;
    await expect(startCheckout('dracula', 'PV-1', fetcher)).resolves.toBe('https://pay.example/x');
    expect(JSON.parse(String(sent?.body))).toEqual({ product: 'dracula', ref: 'PV-1' });
  });

  it('falha sem credenciais (503) ou sem checkout_url', async () => {
    await expect(startCheckout('frankenstein', 'PV-1', reply(503, { code: 'not_configured' }))).rejects.toThrow();
    await expect(startCheckout('frankenstein', 'PV-1', reply(200, { status: 'ok' }))).rejects.toThrow();
  });

  it('conta o prazo de reembolso a partir da compra', () => {
    expect(refundUntil(new Date(2026, 10, 9), 14)).toBe('23 Nov 2026');
  });
});
