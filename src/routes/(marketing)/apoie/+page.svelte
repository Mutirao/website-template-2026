<script lang="ts">
  import { VALORES_SUGERIDOS } from "$lib/apoie"
  import { WebsiteName } from "./../../../config"

  let { data, form } = $props()
</script>

<svelte:head>
  <title>Apoie — {WebsiteName}</title>
  <meta
    name="description"
    content="Apoie a Rede pela Soberania Digital com um valor único ou mensal."
  />
</svelte:head>

<section class="max-w-2xl mx-auto px-6 py-10">
  <h1 class="text-4xl font-bold mb-4">Apoie a Rede</h1>
  <p class="text-lg mb-6">
    O apoio paga os servidores próprios da Rede, onde ficam o login, o app, as
    conversas e as redes abertas. Você escolhe o valor e se é uma vez ou todo
    mês.
  </p>

  {#if !data.aberto}
    <p class="alert">Logo você poderá apoiar por aqui.</p>
  {:else}
    {#if data.teste}
      <p class="alert alert-warning mb-6">
        Modo de teste: nenhuma cobrança é real. Use o cartão 4242 4242 4242
        4242.
      </p>
    {/if}
    <form method="POST" class="flex flex-col gap-6">
      <fieldset>
        <legend class="font-bold mb-2">Frequência</legend>
        <label class="mr-6">
          <input
            type="radio"
            name="frequencia"
            value="unica"
            class="radio radio-sm"
            checked
          /> Uma vez
        </label>
        <label>
          <input
            type="radio"
            name="frequencia"
            value="mensal"
            class="radio radio-sm"
          /> Todo mês
        </label>
      </fieldset>

      <fieldset>
        <legend class="font-bold mb-2">Valor</legend>
        <div class="flex flex-wrap gap-4">
          {#each VALORES_SUGERIDOS as v, i (v)}
            <label>
              <input
                type="radio"
                name="valor"
                value={v}
                class="radio radio-sm"
                checked={i === 1}
              />
              R$ {v}
            </label>
          {/each}
        </div>
        <label class="block mt-4">
          Outro valor (R$ 5 a R$ 5.000)
          <input
            type="text"
            name="outro"
            inputmode="decimal"
            placeholder="Ex.: 30"
            class="input input-bordered w-40 ml-2"
          />
        </label>
      </fieldset>

      {#if form?.erro}
        <p class="text-error" role="alert">{form.erro}</p>
      {/if}

      <button class="btn btn-primary w-fit">Apoiar</button>
    </form>

    <p class="text-sm mt-8 opacity-80">
      O pagamento é feito na página da Stripe, que recebe seu e-mail e os dados
      do cartão. A Rede não guarda nem vê o número do cartão. O apoio mensal
      pode ser cancelado quando você quiser, pelo link que a Stripe manda por
      e-mail.
    </p>
  {/if}
</section>
