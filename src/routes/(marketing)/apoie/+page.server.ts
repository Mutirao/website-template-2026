import { env } from "$env/dynamic/private"
import { fail, redirect } from "@sveltejs/kit"
import { centavos, corpoSessao, criarSessao, type Frequencia } from "$lib/apoie"
import type { Actions, PageServerLoad } from "./$types"

const chave = () => env.PRIVATE_STRIPE_API_KEY?.trim() || ""

export const load: PageServerLoad = () => ({
  aberto: chave() !== "",
  teste: chave().startsWith("sk_test_") || chave().startsWith("rk_test_"),
})

export const actions: Actions = {
  default: async ({ request, url }) => {
    const k = chave()
    if (!k) return fail(503, { erro: "O apoio ainda não está aberto." })
    const f = await request.formData()
    const valor = centavos(
      String(f.get("outro") || "").trim() || String(f.get("valor") || ""),
    )
    if (valor === null) {
      return fail(400, { erro: "Escolha um valor entre R$ 5 e R$ 5.000." })
    }
    const frequencia: Frequencia =
      f.get("frequencia") === "mensal" ? "mensal" : "unica"
    const r = await criarSessao(k, corpoSessao(valor, frequencia, url.origin))
    if ("erro" in r) {
      console.error("stripe: falha ao criar sessão:", r.erro)
      return fail(502, {
        erro: "Não conseguimos abrir o pagamento agora. Tente de novo.",
      })
    }
    redirect(303, r.url)
  },
}
