// src/hooks.server.ts
// O site não tem login próprio nem sessão: quem entra usa a Conta da Rede,
// no app (celular e código pelo WhatsApp).
import { redirect, type Handle } from "@sveltejs/kit"
import { sequence } from "@sveltejs/kit/hooks"
import { ContaDaRedeUrl } from "./config"
import { destinoLegado } from "$lib/legado"

// Endereços antigos do login e da área da conta levam à Conta da Rede.
const contaDaRede: Handle = async ({ event, resolve }) => {
  if (/^\/(login|account|auth)(\/|$)/.test(event.url.pathname)) {
    redirect(303, ContaDaRedeUrl)
  }
  return resolve(event)
}

// T10: os endereços do site antigo (WordPress) levam ao arquivo estático em
// arquivo.soberania.digital, no mesmo caminho. (www. -> domínio principal fica no
// Traefik: com ORIGIN definido, o adapter-node ignora o cabeçalho Host.)
const legado: Handle = async ({ event, resolve }) => {
  const destino = destinoLegado(event.url.pathname)
  if (destino) redirect(301, destino)
  return resolve(event)
}

// Sem rastreador: "no-transform" impede a borda (Cloudflare) de injetar
// scripts no HTML, como o beacon do Web Analytics.
const semInjecao: Handle = async ({ event, resolve }) => {
  const response = await resolve(event)
  if (response.headers.get("content-type")?.startsWith("text/html")) {
    const atual = response.headers.get("cache-control")
    response.headers.set(
      "cache-control",
      atual ? `${atual}, no-transform` : "no-transform",
    )
  }
  return response
}

export const handle: Handle = sequence(semInjecao, legado, contaDaRede)
