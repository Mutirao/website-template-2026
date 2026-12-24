import { fail, redirect } from "@sveltejs/kit"

// Ações da área da conta. Só duas:
// - nova senha, a partir do link de recuperação enviado por e-mail;
// - sair.
// Trocar e-mail e apagar a conta ficam fora do site: a conta é da Rede
// e vale para todos os serviços.
export const actions = {
  updatePassword: async ({ request, locals: { supabase, safeGetSession } }) => {
    const { session, amr } = await safeGetSession()
    if (!session) {
      redirect(303, "/login")
    }

    const formData = await request.formData()
    const newPassword1 = formData.get("newPassword1") as string
    const newPassword2 = formData.get("newPassword2") as string

    const recoveryAmr = amr?.find((x) => x.method === "recovery")
    if (!recoveryAmr) {
      return fail(400, {
        errorMessage:
          "Para trocar a senha, use o link que chega por e-mail (Esqueci a senha).",
        errorFields: [],
      })
    }
    // O link de recuperação vale 15 minutos.
    if (Date.now() - recoveryAmr.timestamp * 1000 > 1000 * 60 * 15) {
      return fail(400, {
        errorMessage:
          "O link expirou. Saia e peça outro em Esqueci a senha. Ele vale 15 minutos.",
        errorFields: [],
      })
    }

    let validationError
    const errorFields = []
    if (!newPassword1) {
      validationError = "Digite a nova senha."
      errorFields.push("newPassword1")
    }
    if (!newPassword2) {
      validationError = "Digite a nova senha duas vezes."
      errorFields.push("newPassword2")
    }
    if (newPassword1.length < 8) {
      validationError = "A senha precisa ter pelo menos 8 caracteres."
      errorFields.push("newPassword1")
    }
    if (newPassword1.length > 72) {
      validationError = "A senha pode ter no máximo 72 caracteres."
      errorFields.push("newPassword1")
    }
    if (newPassword1 != newPassword2) {
      validationError = "As senhas não são iguais."
      errorFields.push("newPassword1")
      errorFields.push("newPassword2")
    }
    if (validationError) {
      return fail(400, {
        errorMessage: validationError,
        errorFields: [...new Set(errorFields)],
      })
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword1,
    })
    if (error) {
      console.error("Erro ao trocar a senha", error.message)
      return fail(500, {
        errorMessage: "Não deu certo. Tente de novo mais tarde.",
        errorFields: [],
      })
    }

    return {}
  },
  signout: async ({ locals: { supabase, safeGetSession } }) => {
    const { session } = await safeGetSession()
    if (session) {
      await supabase.auth.signOut()
    }
    redirect(303, "/")
  },
}
