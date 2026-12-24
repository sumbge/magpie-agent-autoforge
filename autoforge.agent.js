// AutoForge keeps its model and endpoint in ~/.autoforge/config.json, so Magpie
// writes that file: base_url/api_key from connect, and the model the row picks.
// AutoForge reads the file when a session starts (or in ACP _build_cfg).
export const agent = {
  id: "autoforge",
  name: "AutoForge",
  config: "~/.autoforge/config.json",
  format: "json",
  model: "model",
  notice: "AutoForge reads its config at session start: start a new session or restart it to use the new model.",
}

export function connect({ gateway }) {
  if (!gateway?.v1) throw new Error("Magpie's gateway is not available")
  return {
    provider: "magpie",
    base_url: gateway.v1,
    api_key: gateway.key,
    proxy: false,
  }
}
