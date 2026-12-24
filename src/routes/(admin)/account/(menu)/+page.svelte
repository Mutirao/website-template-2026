<script lang="ts">
  import { page } from "$app/stores"
  import { getContext } from "svelte"
  import type { Writable } from "svelte/store"
  import { AppUrl } from "../../../../config"

  let adminSection: Writable<string> = getContext("adminSection")
  adminSection.set("home")

  let { data } = $props()
  let user = $derived(data.user)
  let supabase = $derived(data.supabase)

  let desde = $derived(
    user?.created_at
      ? new Date(user.created_at).toLocaleDateString("pt-BR")
      : "",
  )

  let enviando = $state(false)
  let enviado = $state(false)
  let erro = $state(false)
  const pedirNovaSenha = async () => {
    if (!user?.email) return
    enviando = true
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${$page.url.origin}/auth/callback?next=%2Faccount%2Fsettings%2Freset_password`,
    })
    enviando = false
    enviado = !error
    erro = !!error
  }
</script>

<svelte:head>
  <title>Sua conta</title>
</svelte:head>

<h1 class="text-2xl font-bold mb-2">Sua Conta da Rede</h1>
<p class="max-w-xl">
  É a mesma conta do app da Rede. Uma conta, todos os serviços.
</p>

<div class="card p-6 mt-6 max-w-xl shadow-sm">
  <div class="text-sm text-gray-500">E-mail</div>
  <div class="text-lg mb-3" data-testid="conta-email">{user?.email}</div>
  {#if desde}
    <div class="text-sm text-gray-500">Na Rede desde</div>
    <div class="text-lg">{desde}</div>
  {/if}
</div>

<div class="card p-6 mt-6 max-w-xl shadow-sm">
  <div class="font-bold mb-2">Abrir o app</div>
  <p class="mb-3">Agenda, conversas, mapas e decisões da Rede.</p>
  <a href={AppUrl} class="btn btn-primary btn-sm w-fit">Abrir o app</a>
</div>

<div class="card p-6 mt-6 max-w-xl shadow-sm">
  <div class="font-bold mb-2">Senha</div>
  {#if enviado}
    <p>Enviamos um link para {user?.email}. Ele vale 15 minutos.</p>
  {:else}
    <p class="mb-3">Para trocar a senha, mandamos um link por e-mail.</p>
    <button
      class="btn btn-outline btn-sm w-fit"
      disabled={enviando}
      onclick={pedirNovaSenha}
    >
      {enviando ? "Enviando..." : "Receber o link"}
    </button>
    {#if erro}
      <p class="text-red-700 text-sm mt-2">Não deu certo. Tente mais tarde.</p>
    {/if}
  {/if}
</div>

<div class="card p-6 mt-6 max-w-xl shadow-sm">
  <div class="font-bold mb-2">Apoie a Rede</div>
  <p>Em breve você poderá apoiar a Rede por aqui.</p>
</div>
