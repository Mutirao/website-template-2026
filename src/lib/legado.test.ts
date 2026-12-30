import { describe, expect, it } from "vitest"
import { ARQUIVO, destinoLegado } from "./legado"

describe("destinoLegado", () => {
  it("páginas antigas, com ou sem barra, vão ao arquivo com barra", () => {
    expect(destinoLegado("/carta/")).toBe(`${ARQUIVO}/carta/`)
    expect(destinoLegado("/carta")).toBe(`${ARQUIVO}/carta/`)
    expect(destinoLegado("/primeiro-encontro/links-rapidos/")).toBe(
      `${ARQUIVO}/primeiro-encontro/links-rapidos/`,
    )
  })
  it("notícias datadas, categorias e uploads mantêm o caminho", () => {
    const n =
      "/2025/09/25/ministra-confirma-criacao-de-grupo-colaborativo-com-a-rede-pela-soberania-digital/"
    expect(destinoLegado(n)).toBe(`${ARQUIVO}${n}`)
    expect(destinoLegado("/category/noticias/")).toBe(
      `${ARQUIVO}/category/noticias/`,
    )
    expect(destinoLegado("/wp-content/uploads/2024/01/x.jpg")).toBe(
      `${ARQUIVO}/wp-content/uploads/2024/01/x.jpg`,
    )
  })
  it("caminhos do site novo ficam", () => {
    for (const c of [
      "/",
      "/apoie",
      "/apoie/obrigado",
      "/login",
      "/_app/x.js",
      "/favicon.png",
      "/cartaz",
    ]) {
      expect(destinoLegado(c)).toBeNull()
    }
  })
  it("não vira redirecionamento aberto", () => {
    expect(destinoLegado("//mal.example/carta")).toBeNull()
    expect(destinoLegado("mal.example")).toBeNull()
  })
})
