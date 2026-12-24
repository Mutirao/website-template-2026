# Site da Rede pela Soberania Digital

Site da Rede em `https://novo.soberania.digital`. Feito em SvelteKit, a partir do modelo CMSaasStarter (licença MIT, ver `LICENSE`).

## O que tem

- A página da Rede: o que é, o app, princípios, como participar e "Apoie — em breve".
- Entrar e criar conta com a **Conta da Rede** (Supabase Auth em `base.mutirao.org.br`), a mesma do app.
- Área da conta: e-mail, data de entrada, link para o app, troca de senha por e-mail e sair.

## O que não tem

- **Cobrança.** O "Apoie" está em breve. Não há Stripe, chave nem rota de pagamento.
- **Tabelas próprias.** O site não cria nada no banco: sem `profiles`, sem gatilho em `auth.users`.
- **Rastreador.** Sem analytics nem pixel. O único cookie é o da sessão, depois de entrar. Por isso não há aviso de cookies.
- **Trocar e-mail e apagar a conta.** A conta vale para todos os serviços da Rede, então isso não fica no site.

## Segurança: lacuna conhecida

O segundo fator (TOTP) da Rede fica no Dex de `id.soberania.digital`. Este site entra **direto no Supabase**, só com e-mail e senha. Então aqui **não há segundo fator**.

Por isso, no piloto, o site só mostra a conta. Nada sensível deve entrar aqui antes de o login passar pelo Dex. Não ligue o MFA do Supabase para fechar essa lacuna: o teste T12 mostrou que ele não vale para os outros apps.

## Rodar

```sh
cp .env.example .env    # preencha a chave anon
npm ci
npm run dev
./checks.sh             # formato, lint, svelte-check e testes
```

## Variáveis

| Nome                       | Para quê                                                     |
| -------------------------- | ------------------------------------------------------------ |
| `PUBLIC_SUPABASE_URL`      | URL do Supabase (`https://base.mutirao.org.br`)              |
| `PUBLIC_SUPABASE_ANON_KEY` | chave anon (pública, mas fica fora do repo e da imagem)      |
| `ORIGIN`                   | URL pública do site, para o adapter-node aceitar formulários |
| `PORT`                     | porta do servidor (3000)                                     |

As duas do Supabase são lidas em tempo de execução. A imagem não leva chave nenhuma.

## Publicar

```sh
docker build -t ghcr.io/mutirao/website-template-2026:<commit> .
docker push ghcr.io/mutirao/website-template-2026:<commit>
```

No cluster, os manifests ficam no gitops em `clusters/production/applications/soberania-site/`. Troque a tag da imagem lá e faça push em `main`.

O Supabase Auth precisa aceitar `https://novo.soberania.digital/**` nos redirects (`ADDITIONAL_REDIRECT_URLS` no Coolify), para os links de confirmação e de senha voltarem ao site.
