<script lang="ts">
  import { Auth } from "@supabase/auth-ui-svelte"
  import { sharedAppearance, oauthProviders, ptBR } from "../login_config"

  let { data } = $props()
</script>

<svelte:head>
  <title>Criar conta</title>
</svelte:head>

<h1 class="text-2xl font-bold mb-6">Criar conta</h1>
<Auth
  supabaseClient={data.supabase}
  view="sign_up"
  redirectTo={`${data.url}/auth/callback`}
  showLinks={false}
  providers={oauthProviders}
  socialLayout="horizontal"
  appearance={sharedAppearance}
  localization={ptBR}
  additionalData={undefined}
/>
<div class="text-l text-slate-800 mt-4 mb-2">
  Já tem conta? <a class="underline" href="/login/sign_in">Entre</a>.
</div>
