import { env } from "$env/dynamic/private"
import { lerSessao } from "$lib/apoie"
import type { PageServerLoad } from "./$types"

export const load: PageServerLoad = async ({ url }) => {
  const k = env.PRIVATE_STRIPE_API_KEY?.trim()
  const id = url.searchParams.get("sessao") ?? ""
  const s = k && id ? await lerSessao(k, id) : null
  return { pago: s?.pago ?? false, mensal: s?.mensal ?? false }
}
