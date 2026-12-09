export type Env = { mode: "mobile" | "desktop"; low: boolean };

/* Touch devices and small screens get the static experience; on desktop,
   few cores / little memory / a constrained connection selects the low
   tier: 720p video, opacity-only transitions, no backdrop blur. */
export function detectEnv(): Env {
  const mobile =
    window.matchMedia("(max-width: 767px)").matches ||
    window.matchMedia("(pointer: coarse) and (hover: none)").matches;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const conn = nav.connection;
  const slowNet =
    !!conn && (!!conn.saveData || /(slow-2g|2g|3g)/.test(conn.effectiveType ?? ""));

  return { mode: mobile ? "mobile" : "desktop", low: cores <= 4 || memory <= 4 || slowNet };
}
