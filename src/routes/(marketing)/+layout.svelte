<script lang="ts">
  import {
    AppUrl,
    CartaUrl,
    ContaDaRedeUrl,
    MastodonUrl,
    MatrixUrl,
    ReunioesUrl,
    TelegramUrl,
    WebsiteName,
  } from "./../../config"
  import "../../app.css"

  interface Props {
    children?: import("svelte").Snippet
  }

  let { children }: Props = $props()
</script>

<div class="navbar bg-base-100 container mx-auto">
  <div class="flex-1">
    <a class="btn btn-ghost normal-case text-xl" href="/">{WebsiteName}</a>
  </div>
  <div class="flex-none">
    <ul class="menu menu-horizontal px-1 hidden sm:flex font-bold text-lg">
      <li class="md:mx-2"><a href={AppUrl}>O app</a></li>
      <li class="md:mx-2"><a href="/#participar">Participe</a></li>
      <li class="md:mx-2"><a href="/#apoie">Apoie</a></li>
      <li class="md:mx-2">
        <a href={ContaDaRedeUrl} class="border border-primary"
          >Entrar com a Conta da Rede</a
        >
      </li>
    </ul>
    <div class="dropdown dropdown-end sm:hidden">
      <!-- svelte-ignore a11y_label_has_associated_control -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <label tabindex="0" class="btn btn-ghost btn-circle" aria-label="Menu">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          ><path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h7"
          /></svg
        >
      </label>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <ul
        tabindex="0"
        class="menu menu-lg dropdown-content mt-3 z-1 p-2 shadow-sm bg-base-100 rounded-box w-52 font-bold"
      >
        <li><a href={AppUrl}>O app</a></li>
        <li><a href="/#participar">Participe</a></li>
        <li><a href="/#apoie">Apoie</a></li>
        <li><a href={ContaDaRedeUrl}>Entrar com a Conta da Rede</a></li>
      </ul>
    </div>
  </div>
</div>

<div class="">
  {@render children?.()}
</div>

<!-- Spacer grows so the footer can be at bottom on short pages -->
<div class="grow"></div>
<div class="">
  <div class="border-t max-w-[1000px] mx-auto"></div>
  <footer
    class="footer md:footer-horizontal p-10 gap-x-48 lg:gap-x-64 place-content-center text-base"
  >
    <nav>
      <span class="footer-title opacity-80">A Rede</span>
      <a class="link link-hover my-1" href={CartaUrl}>A carta</a>
      <a class="link link-hover my-1" href={ReunioesUrl}>Reuniões</a>
      <a class="link link-hover my-1" href={AppUrl}>O app</a>
    </nav>
    <nav>
      <span class="footer-title opacity-80">Converse</span>
      <a class="link link-hover my-1" href={TelegramUrl}>Telegram</a>
      <a class="link link-hover my-1" href={MatrixUrl}>Matrix</a>
      <a class="link link-hover my-1" href={MastodonUrl}>Mastodon</a>
    </nav>
    <aside class="max-w-[260px]">
      <span class="footer-title opacity-80">Este site</span>
      <p>Sem rastreador e sem anúncio.</p>
      <p>Sem cookie: o login fica na Conta da Rede.</p>
    </aside>
  </footer>
</div>
