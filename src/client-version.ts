export const DEFAULT_WEBGL_URL = "https://game.mahjongsoul.com/";
export function normalizeVersion(value: unknown): string {
    const version = String(value ?? "")
        .trim()
        .replace(/^WebGL_2022-/, "")
        .replace(/^web-/, "")
        .replace(/\.w$/, "");
    if (!/^\d+(?:\.\d+){2,3}$/.test(version))
        throw new Error(`Invalid Mahjong Soul client version: ${value}`);
    return version;
}
export function extractResourceVersion(text: string): string | null {
    return (
        text.match(/__webglResVersion\s*=\s*["'](0\.\d+\.\d+)["']/i)?.[1] ??
        text.match(/\b(0\.16\.\d+)\b/)?.[1] ??
        null
    );
}
export async function getClientVersion(
    url = DEFAULT_WEBGL_URL,
): Promise<string> {
    const response = await fetch(url);
    if (!response.ok)
        throw new Error(
            `Mahjong Soul WebGL page request failed (${response.status}).`,
        );
  const version = extractResourceVersion(await response.text());

  if (!version) {
    throw new Error("Mahjong Soul client version was not found.");
  }

  return normalizeVersion(version);
}
