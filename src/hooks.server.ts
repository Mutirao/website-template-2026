// src/hooks.server.ts
// A URL e a chave anon do Supabase chegam em tempo de execução
// ($env/dynamic): a imagem não leva chave nenhuma.
// O site não usa a chave service role.
import { env } from "$env/dynamic/public"
import { building } from "$app/environment"
import { createServerClient } from "@supabase/ssr"
import { type AMREntry } from "@supabase/supabase-js"
import type { Handle } from "@sveltejs/kit"
import { sequence } from "@sveltejs/kit/hooks"

export const supabase: Handle = async ({ event, resolve }) => {
  // Páginas pré-renderizadas no build não usam sessão nem env.
  if (building) {
    return resolve(event)
  }
  event.locals.supabase = createServerClient(
    env.PUBLIC_SUPABASE_URL ?? "",
    env.PUBLIC_SUPABASE_ANON_KEY ?? "",
    {
      cookies: {
        getAll: () => event.cookies.getAll(),
        /**
         * SvelteKit's cookies API requires `path` to be explicitly set in
         * the cookie options. Setting `path` to `/` replicates previous/
         * standard behavior.
         */
        setAll: (
          cookiesToSet: {
            name: string
            value: string
            options: Record<string, unknown>
          }[],
        ) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            event.cookies.set(name, value, { ...options, path: "/" })
          })
        },
      },
    },
  )

  // https://github.com/supabase/auth-js/issues/888#issuecomment-2189298518
  if ("suppressGetSessionWarning" in event.locals.supabase.auth) {
    // @ts-expect-error - suppressGetSessionWarning is not part of the official API
    event.locals.supabase.auth.suppressGetSessionWarning = true
  } else {
    console.warn(
      "SupabaseAuthClient#suppressGetSessionWarning was removed. See https://github.com/supabase/auth-js/issues/888.",
    )
  }

  /**
   * Unlike `supabase.auth.getSession()`, which returns the session _without_
   * validating the JWT, this function also calls `getUser()` to validate the
   * JWT before returning the session.
   */
  event.locals.safeGetSession = async () => {
    const {
      data: { session },
    } = await event.locals.supabase.auth.getSession()
    if (!session) {
      return { session: null, user: null, amr: null }
    }

    const {
      data: { user },
      error: userError,
    } = await event.locals.supabase.auth.getUser()
    if (userError) {
      // JWT validation has failed
      return { session: null, user: null, amr: null }
    }

    const { data: aal, error: amrError } =
      await event.locals.supabase.auth.mfa.getAuthenticatorAssuranceLevel()
    if (amrError) {
      return { session, user, amr: null }
    }

    return {
      session,
      user,
      amr: aal.currentAuthenticationMethods as AMREntry[],
    }
  }

  return resolve(event, {
    filterSerializedResponseHeaders(name) {
      return name === "content-range" || name === "x-supabase-api-version"
    },
  })
}

// Not called for prerendered marketing pages so generally okay to call on ever server request
// Next-page CSR will mean relatively minimal calls to this hook
const authGuard: Handle = async ({ event, resolve }) => {
  if (building) {
    return resolve(event)
  }
  const { session, user } = await event.locals.safeGetSession()
  event.locals.session = session
  event.locals.user = user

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

export const handle: Handle = sequence(semInjecao, supabase, authGuard)
