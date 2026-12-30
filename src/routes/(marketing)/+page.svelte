<script lang="ts">
  import { page } from "$app/state"
  import {
    AppUrl,
    CartaUrl,
    ContaDaRedeUrl,
    MatrixUrl,
    ReunioesUrl,
    TelegramUrl,
    WebsiteName,
    WebsiteDescription,
  } from "./../../config"

  const ldJson = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: WebsiteName,
    // o domínio que serviu a página (novo. hoje, soberania.digital depois do T10)
    url: page.url.origin,
  }
  const jsonldScript = `<script type="application/ld+json">${
    JSON.stringify(ldJson) + "<"
  }/script>`

  const app = [
    {
      titulo: "Uma conta só",
      texto: "Você entra uma vez e usa todos os serviços da Rede.",
    },
    {
      titulo: "Decidir junto",
      texto: "Propostas, debates e votações no Decidim, pela Plantaformas.",
    },
    {
      titulo: "Mapear o território",
      texto: "Organizações, espaços e eventos perto de você, no Mapas.",
    },
    {
      titulo: "Conversar e publicar",
      texto:
        "Salas de conversa em XMPP e publicação em redes abertas, como o Fediverso.",
    },
    {
      titulo: "Ao vivo e acervo",
      texto: "Transmissão com gravação e transcrição, guardadas na Baobáxia.",
    },
  ]

  const principios = [
    {
      titulo: "Sem rastreador",
      texto: "Nenhum anúncio, pixel ou ferramenta de análise de terceiros.",
    },
    {
      titulo: "Sem algoritmo",
      texto: "As coisas aparecem em ordem de data. Ninguém escolhe por você.",
    },
    {
      titulo: "Dados mínimos",
      texto: "Só o necessário, com o cuidado que a LGPD pede.",
    },
  ]
</script>

<svelte:head>
  <title>{WebsiteName}</title>
  <meta name="description" content={WebsiteDescription} />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html jsonldScript}
</svelte:head>

<div class="hero min-h-[50vh]">
  <div class="hero-content text-center py-12">
    <div class="max-w-2xl">
      <h1 class="text-4xl md:text-6xl font-bold">
        Rede pela Soberania Digital
      </h1>
      <p class="text-xl mt-6">
        Tecnologia livre, pública e sob controle democrático.
      </p>
      <p class="text-lg mt-2">
        Uma articulação da sociedade civil, nas 5 regiões do país.
      </p>
      <div class="mt-8 flex flex-wrap gap-3 justify-center">
        <a href={AppUrl} class="btn btn-primary">Abrir o app</a>
        <a href={ContaDaRedeUrl} class="btn btn-outline btn-primary"
          >Entrar com a Conta da Rede</a
        >
      </div>
    </div>
  </div>
</div>

<section class="max-w-3xl mx-auto px-6 py-10" id="rede">
  <h2 class="text-3xl font-bold mb-4">O que é a Rede</h2>
  <p class="text-lg mb-3">
    Movimentos, comunidades, universidades, sindicatos, parlamentares e
    lideranças sociais que querem um Brasil dono da própria tecnologia.
  </p>
  <p class="text-lg">
    Defendemos uma infraestrutura digital própria, com código aberto e controle
    democrático sobre dados, algoritmos e redes. A Rede se reúne desde 1º de
    julho de 2023.
  </p>
</section>

<section class="bg-base-200 py-10" id="app">
  <div class="max-w-3xl mx-auto px-6">
    <h2 class="text-3xl font-bold mb-2">O app da sua organização</h2>
    <p class="text-lg mb-6">
      O app da Rede junta as ferramentas livres que já usamos. Cada organização
      pode ter o seu.
    </p>
    <ul class="grid gap-4 md:grid-cols-2">
      {#each app as item}
        <li class="card bg-base-100 p-5 shadow-sm">
          <div class="font-bold text-lg">{item.titulo}</div>
          <div>{item.texto}</div>
        </li>
      {/each}
    </ul>
    <div class="mt-6">
      <a href={AppUrl} class="btn btn-primary">Abrir o app</a>
    </div>
  </div>
</section>

<section class="max-w-3xl mx-auto px-6 py-10" id="principios">
  <h2 class="text-3xl font-bold mb-6">Princípios</h2>
  <ul class="grid gap-4 md:grid-cols-3">
    {#each principios as item}
      <li>
        <div class="font-bold text-lg">{item.titulo}</div>
        <div>{item.texto}</div>
      </li>
    {/each}
  </ul>
</section>

<section class="bg-base-200 py-10" id="participar">
  <div class="max-w-3xl mx-auto px-6">
    <h2 class="text-3xl font-bold mb-6">Como participar</h2>
    <ol class="list-decimal pl-6 space-y-3 text-lg">
      <li>
        Leia e assine a <a class="link" href={CartaUrl}>carta</a>.
      </li>
      <li>
        Entre no grupo do <a class="link" href={TelegramUrl}>Telegram</a> ou da
        <a class="link" href={MatrixUrl}>Matrix</a>.
      </li>
      <li>
        Acompanhe as <a class="link" href={ReunioesUrl}>reuniões</a> na Plantaformas.
      </li>
      <li>
        <a class="link" href={ContaDaRedeUrl}>Entre com a Conta da Rede</a>, só
        com o celular e um código no WhatsApp, e abra o app.
      </li>
    </ol>
  </div>
</section>

<section class="max-w-3xl mx-auto px-6 py-10" id="apoie">
  <h2 class="text-3xl font-bold mb-4">Apoie</h2>
  <p class="text-lg mb-4">
    O apoio paga os servidores próprios da Rede. Pode ser uma vez ou todo mês.
  </p>
  <a class="btn btn-primary" href="/apoie">Apoiar a Rede</a>
</section>
