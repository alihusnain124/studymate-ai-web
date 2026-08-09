export type AsyncStatus = "idle" | "loading" | "succeeded" | "failed";

export function shouldSkipFetch(status: AsyncStatus): boolean {
  return status === "loading" || status === "succeeded";
}
