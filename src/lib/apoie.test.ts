import { describe, expect, it } from "vitest"
import { centavos, corpoSessao, criarSessao, lerSessao } from "./apoie"

describe("centavos", () => {
  it("aceita valores dentro do limite", () => {
    expect(centavos("25")).toBe(2500)
    expect(centavos("12,50")).toBe(1250)
    expect(centavos("5")).toBe(500)
  })
  it("recusa vazio, abaixo, acima e lixo", () => {
    for (const v of [null, "", "4.99", "5001", "abc", "-10", "Infinity"]) {
      expect(centavos(v)).toBeNull()
    }
  })
})

describe("corpoSessao", () => {
  it("apoio único: pagamento em reais, botão de doação", () => {
    const p = corpoSessao(2500, "unica", "https://novo.soberania.digital")
    expect(p.get("mode")).toBe("payment")
    expect(p.get("submit_type")).toBe("donate")
    expect(p.get("line_items[0][price_data][currency]")).toBe("brl")
    expect(p.get("line_items[0][price_data][unit_amount]")).toBe("2500")
    expect(p.get("line_items[0][price_data][recurring][interval]")).toBeNull()
    expect(p.get("success_url")).toBe(
      "https://novo.soberania.digital/apoie/obrigado?sessao={CHECKOUT_SESSION_ID}",
    )
  })
  it("apoio mensal: assinatura com intervalo de mês", () => {
    const p = corpoSessao(1000, "mensal", "https://x")
    expect(p.get("mode")).toBe("subscription")
    expect(p.get("submit_type")).toBeNull()
    expect(p.get("line_items[0][price_data][recurring][interval]")).toBe(
      "month",
    )
  })
  it("não manda dado pessoal para a Stripe", () => {
    const p = corpoSessao(1000, "unica", "https://x")
    expect([...p.keys()].some((k) => /email|customer|metadata/.test(k))).toBe(
      false,
    )
  })
})

describe("chamadas à Stripe", () => {
  it("criarSessao devolve a url ou o erro", async () => {
    const ok = (async () =>
      new Response(JSON.stringify({ url: "https://checkout.stripe.com/c/x" }), {
        status: 200,
      })) as typeof fetch
    expect(await criarSessao("sk_test_x", new URLSearchParams(), ok)).toEqual({
      url: "https://checkout.stripe.com/c/x",
    })
    const falha = (async () =>
      new Response(JSON.stringify({ error: { message: "Invalid API Key" } }), {
        status: 401,
      })) as typeof fetch
    expect(
      await criarSessao("sk_test_x", new URLSearchParams(), falha),
    ).toEqual({ erro: "Invalid API Key" })
  })
  it("lerSessao recusa id fora do formato sem chamar a API", async () => {
    let chamou = false
    const f = (async () => {
      chamou = true
      return new Response("{}")
    }) as typeof fetch
    expect(await lerSessao("sk", "../../v1/charges", f)).toBeNull()
    expect(chamou).toBe(false)
  })
})
