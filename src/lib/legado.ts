// Endereços do site antigo (WordPress de soberania.digital, até o T10). Quando o
// site novo assumir o domínio, eles levam ao arquivo estático, no mesmo caminho.
// Lista tirada do sitemap do WordPress em 29/12/2026, mais os padrões do WordPress.

export const ARQUIVO = "https://arquivo.soberania.digital"

const PAGINAS = new Set([
  "/noticias",
  "/ao-vivo",
  "/decalogo",
  "/encontro-soberania",
  "/encontro",
  "/elementor-39765",
  "/primeiro-encontro",
  "/primeiro-encontro/links-rapidos",
  "/carta",
  "/papo-ze-dirceu",
  "/manifesto",
  "/enquete",
  "/reunioes",
  "/manifesto-pela-soberania-digital-nas-universidades-publicas-brasileiras-2",
  "/friends",
  "/reuniao-de-30-01-2024",
  "/reuniao-de-lancamento",
  "/pagina-do-mailpoet",
  "/diferentes-ideias-sobre",
])

// Notícias datadas, categorias e arquivos do WordPress.
const PADROES = [
  /^\/\d{4}\/\d{2}(\/|$)/,
  /^\/(category|tag|author)\//,
  /^\/wp-(content|includes)\//,
]

/** Endereço no arquivo para um caminho antigo, ou null se o caminho é do site novo. */
export function destinoLegado(caminho: string): string | null {
  if (!caminho.startsWith("/") || caminho.startsWith("//")) return null
  const semBarra =
    caminho.length > 1 && caminho.endsWith("/") ? caminho.slice(0, -1) : caminho
  if (PAGINAS.has(semBarra)) return `${ARQUIVO}${semBarra}/`
  if (PADROES.some((p) => p.test(caminho))) return `${ARQUIVO}${caminho}`
  return null
}
