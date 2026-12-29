<script lang="ts">
  import { WebsiteName } from "./../../../../config"

  let { data } = $props()
</script>

<svelte:head>
  <title>Obrigado — {WebsiteName}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="max-w-2xl mx-auto px-6 py-10">
  {#if data.pago}
    <h1 class="text-4xl font-bold mb-4">Obrigado pelo apoio!</h1>
    <p class="text-lg">
      {data.mensal
        ? "Seu apoio mensal está ativo. A Stripe manda o recibo por e-mail todo mês."
        : "Recebemos seu apoio. A Stripe manda o recibo por e-mail."}
    </p>
  {:else}
    <h1 class="text-4xl font-bold mb-4">Pagamento em andamento</h1>
    <p class="text-lg">
      Ainda não temos a confirmação. Se você concluiu o pagamento, o recibo
      chega por e-mail. Se não, <a class="link" href="/apoie">tente de novo</a>.
    </p>
  {/if}
</section>
