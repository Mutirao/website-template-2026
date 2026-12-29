// Apoio pela Stripe Checkout. O site não guarda nada: a pessoa paga na página
// da Stripe, que recebe e-mail e cartão. Sem SDK: uma chamada HTTP à API.

export const VALORES_SUGERIDOS = [10, 25, 50, 100] as const
export const VALOR_MIN = 5
export const VALOR_MAX = 5000

export type Frequencia = "unica" | "mensal"

/** Valor em reais vindo do formulário -> centavos, ou null se inválido. */
export function centavos(valor: string | null): number | null {
  if (!valor) return null
  const n = Number(valor.replace(",", "."))
  if (!Number.isFinite(n) || n < VALOR_MIN || n > VALOR_MAX) return null
  return Math.round(n * 100)
}

/** Corpo (form-encoded) do POST /v1/checkout/sessions. */
export function corpoSessao(
  valorCentavos: number,
  frequencia: Frequencia,
  origem: string,
): URLSearchParams {
  const p = new URLSearchParams()
  const mensal = frequencia === "mensal"
  p.set("mode", mensal ? "subscription" : "payment")
  p.set("locale", "pt-BR")
  p.set("success_url", `${origem}/apoie/obrigado?sessao={CHECKOUT_SESSION_ID}`)
  p.set("cancel_url", `${origem}/apoie`)
  p.set("line_items[0][quantity]", "1")
  p.set("line_items[0][price_data][currency]", "brl")
  p.set("line_items[0][price_data][unit_amount]", String(valorCentavos))
  p.set(
    "line_items[0][price_data][product_data][name]",
    mensal
      ? "Apoio mensal à Rede pela Soberania Digital"
      : "Apoio à Rede pela Soberania Digital",
  )
  if (mensal) {
    p.set("line_items[0][price_data][recurring][interval]", "month")
  } else {
    p.set("submit_type", "donate")
  }
  return p
}

export async function criarSessao(
  chave: string,
  corpo: URLSearchParams,
  f: typeof fetch = fetch,
): Promise<{ url: string } | { erro: string }> {
  const r = await f("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${chave}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: corpo,
  })
  const d = (await r.json()) as { url?: string; error?: { message?: string } }
  if (!r.ok || !d.url) return { erro: d.error?.message ?? `HTTP ${r.status}` }
  return { url: d.url }
}

export async function lerSessao(
  chave: string,
  id: string,
  f: typeof fetch = fetch,
): Promise<{ pago: boolean; mensal: boolean } | null> {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return null
  const r = await f(
    `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`,
    { headers: { Authorization: `Bearer ${chave}` } },
  )
  if (!r.ok) return null
  const d = (await r.json()) as { payment_status?: string; mode?: string }
  return {
    pago: d.payment_status === "paid",
    mensal: d.mode === "subscription",
  }
}
