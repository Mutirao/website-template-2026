import { ThemeSupa } from "@supabase/auth-ui-shared"
import type { Provider } from "@supabase/supabase-js"

// Só e-mail e senha da Conta da Rede. Nenhum login de terceiros.
export const oauthProviders = [] as Provider[]

// Textos do formulário em português.
export const ptBR = {
  variables: {
    sign_in: {
      email_label: "E-mail",
      password_label: "Senha",
      email_input_placeholder: "seu@email.org",
      password_input_placeholder: "Sua senha",
      button_label: "Entrar",
      loading_button_label: "Entrando...",
      link_text: "Já tem conta? Entre",
    },
    sign_up: {
      email_label: "E-mail",
      password_label: "Senha",
      email_input_placeholder: "seu@email.org",
      password_input_placeholder: "Crie uma senha",
      button_label: "Criar conta",
      loading_button_label: "Criando...",
      link_text: "Não tem conta? Crie uma",
      confirmation_text: "Enviamos um link de confirmação para o seu e-mail.",
    },
    forgotten_password: {
      email_label: "E-mail",
      password_label: "Senha",
      email_input_placeholder: "seu@email.org",
      button_label: "Enviar o link",
      loading_button_label: "Enviando...",
      link_text: "Esqueci a senha",
      confirmation_text: "Enviamos um link para o seu e-mail.",
    },
  },
}

// use the css variables from DaisyUI to style Supabase auth template
export const sharedAppearance = {
  theme: ThemeSupa,
  variables: {
    default: {
      colors: {
        brand: "oklch(var(--p))",
        brandAccent: "oklch(var(--ac))",
        inputText: "oklch(var(--n))",
        brandButtonText: "oklch(var(--pc))",
        messageText: "oklch(var(--b))",
        dividerBackground: "oklch(var(--n))",
        inputLabelText: "oklch(var(--n))",
        defaultButtonText: "oklch(var(--n))",
        anchorTextColor: "oklch(var(--p))",
      },
      fontSizes: {
        baseInputSize: "16px",
      },
    },
  },
  className: {
    button: "authBtn",
  },
}
