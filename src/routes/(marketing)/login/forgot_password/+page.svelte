<script lang="ts">
  import { Auth } from "@supabase/auth-ui-svelte"
  import { sharedAppearance, oauthProviders, ptBR } from "../login_config"

  let { data } = $props()
</script>

<svelte:head>
  <title>Esqueci a senha</title>
</svelte:head>

<h1 class="text-2xl font-bold mb-6">Esqueci a senha</h1>
<Auth
  supabaseClient={data.supabase}
  view="forgotten_password"
  redirectTo={`${data.url}/auth/callback?next=%2Faccount%2Fsettings%2Freset_password`}
  providers={oauthProviders}
  socialLayout="horizontal"
  showLinks={false}
  appearance={sharedAppearance}
  localization={ptBR}
  additionalData={undefined}
/>
<div class="text-l text-slate-800 mt-4">
  Lembrou? <a class="underline" href="/login/sign_in">Entre</a>.
</div>
