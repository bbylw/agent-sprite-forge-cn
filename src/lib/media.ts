const BASE = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

/** Resolve a file under /public/media against the deployed base path. */
export function media(path: string) {
  return `${BASE}/media/${path.replace(/^\//, "")}`;
}
