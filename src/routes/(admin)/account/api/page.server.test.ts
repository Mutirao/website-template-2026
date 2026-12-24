import { describe, it, expect, vi } from "vitest"
import { actions } from "./+page.server"

type Amr = { method: string; timestamp: number }[]

const evento = (amr: Amr, campos: Record<string, string>) => {
  const form = new FormData()
  for (const [k, v] of Object.entries(campos)) form.set(k, v)
  const updateUser = vi.fn().mockResolvedValue({ error: null })
  return {
    updateUser,
    ev: {
      request: { formData: async () => form },
      locals: {
        supabase: { auth: { updateUser } },
        safeGetSession: async () => ({ session: {}, user: {}, amr }),
      },
    },
  }
}

const agora = () => Math.floor(Date.now() / 1000)
const senha = { newPassword1: "senha-nova-1", newPassword2: "senha-nova-1" }

describe("updatePassword", () => {
  it("recusa sessão sem link de recuperação", async () => {
    const { ev, updateUser } = evento(
      [{ method: "password", timestamp: agora() }],
      senha,
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const r = (await actions.updatePassword(ev as any)) as any
    expect(r.status).toBe(400)
    expect(updateUser).not.toHaveBeenCalled()
  })

  it("recusa senhas diferentes", async () => {
    const { ev, updateUser } = evento(
      [{ method: "recovery", timestamp: agora() }],
      { newPassword1: "senha-nova-1", newPassword2: "outra-senha" },
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const r = (await actions.updatePassword(ev as any)) as any
    expect(r.status).toBe(400)
    expect(updateUser).not.toHaveBeenCalled()
  })

  it("troca a senha com link de recuperação válido", async () => {
    const { ev, updateUser } = evento(
      [{ method: "recovery", timestamp: agora() }],
      senha,
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await actions.updatePassword(ev as any)
    expect(updateUser).toHaveBeenCalledWith({ password: "senha-nova-1" })
  })
})
