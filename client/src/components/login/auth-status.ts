// What a form is doing, so the page around it can react.
export type AuthStatus = "idle" | "busy" | "error" | "success";

export function authStatus(
  state: { error?: string; success?: boolean },
  isPending: boolean,
): AuthStatus {
  if (isPending) return "busy";
  if (state.error) return "error";
  return state.success ? "success" : "idle";
}
