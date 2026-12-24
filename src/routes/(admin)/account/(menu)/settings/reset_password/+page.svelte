<script lang="ts">
  import { getContext } from "svelte"
  import type { Writable } from "svelte/store"
  import SettingsModule from "../settings_module.svelte"

  let adminSection: Writable<string> = getContext("adminSection")
  adminSection.set("home")
</script>

<svelte:head>
  <title>Nova senha</title>
</svelte:head>

<h1 class="text-2xl font-bold mb-6">Nova senha</h1>

<SettingsModule
  title="Nova senha"
  editable={true}
  saveButtonTitle="Salvar senha"
  successTitle="Senha trocada"
  successBody="Na próxima entrada, use a senha nova."
  formTarget="/account/api?/updatePassword"
  fields={[
    {
      id: "newPassword1",
      label: "Nova senha",
      initialValue: "",
      inputType: "password",
    },
    {
      id: "newPassword2",
      label: "Repita a nova senha",
      initialValue: "",
      inputType: "password",
    },
  ]}
/>
