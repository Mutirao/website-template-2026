import { env } from "$env/dynamic/public"
import {
  createBrowserClient,
  createServerClient,
  isBrowser,
} from "@supabase/ssr"
import { redirect } from "@sveltejs/kit"
import { load_helper } from "$lib/load_helpers"

// A área da conta só mostra a Conta da Rede (Supabase Auth).
// O site não cria nem lê tabelas próprias no banco.
export const load = async ({ fetch, data, depends }) => {
  depends("supabase:auth")

  const supabase = isBrowser()
    ? createBrowserClient(
        env.PUBLIC_SUPABASE_URL ?? "",
        env.PUBLIC_SUPABASE_ANON_KEY ?? "",
        {
          global: {
            fetch,
          },
        },
      )
    : createServerClient(
        env.PUBLIC_SUPABASE_URL ?? "",
        env.PUBLIC_SUPABASE_ANON_KEY ?? "",
        {
          global: {
            fetch,
          },
          cookies: {
            getAll() {
              return data.cookies
            },
          },
        },
      )

  const { session, user } = await load_helper(data.session, supabase)
  if (!session || !user) {
    redirect(303, "/login")
  }

  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()

  return {
    supabase,
    session,
    user,
    amr: aal?.currentAuthenticationMethods,
  }
}
