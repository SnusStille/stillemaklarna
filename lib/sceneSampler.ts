/* Adaptive glass: sample the video's brightness behind the active panel
   and flip its tint — white glass over dark scenes, dark glass over light
   ones. The frame is drawn into a tiny offscreen canvas and only the
   region under the panel (mapped through object-cover) is averaged.
   Thresholds have hysteresis so mid-tone frames never flicker. Skipped
   entirely on the low tier, whose glass is a solid tint. */
export function createSceneSampler(
  video: HTMLVideoElement,
  { low }: { low: boolean }
) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 54;
  const ctx = low ? null : canvas.getContext("2d", { willReadFrequently: true });
  let lastSample = 0;

  function sampleScene(panel: HTMLElement) {
    if (!ctx || video.readyState < 2 || !video.videoWidth) return;
    try {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    } catch {
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.max(vw / video.videoWidth, vh / video.videoHeight);
    const dispW = video.videoWidth * scale;
    const dispH = video.videoHeight * scale;
    const offX = (dispW - vw) / 2;
    const offY = (dispH - vh) / 2;
    const rect = panel.getBoundingClientRect();
    const sx = Math.max(0, Math.floor(((rect.left + offX) / dispW) * canvas.width));
    const sy = Math.max(0, Math.floor(((rect.top + offY) / dispH) * canvas.height));
    const ex = Math.min(canvas.width, Math.ceil(((rect.right + offX) / dispW) * canvas.width));
    const ey = Math.min(canvas.height, Math.ceil(((rect.bottom + offY) / dispH) * canvas.height));
    if (ex - sx < 1 || ey - sy < 1) return;
    const data = ctx.getImageData(sx, sy, ex - sx, ey - sy).data;
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) {
      sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    }
    const lum = sum / (data.length / 4) / 255;
    /* White glass brightens the backdrop, so white text stops passing
       WCAG AA (4.5:1) once the scene behind exceeds ~0.40 luminance —
       that's the flip point, with hysteresis against flicker. */
    const scene = panel.dataset.scene;
    if (scene === "light" ? lum < 0.36 : lum > 0.42) {
      panel.dataset.scene = scene === "light" ? "dark" : "light";
    }
  }

  /* Throttled to every 180ms; pass `force` to sample immediately (e.g. on
     a panel transition). Pass `panel = null` when there's nothing to
     sample — the throttle clock still advances, matching the original
     behavior where panel 1 (fixed dark glass) is skipped but timing
     bookkeeping continues regardless. */
  function sample(panel: HTMLElement | null, force = false) {
    if (!ctx) return;
    const now = performance.now();
    if (!force && now - lastSample < 180) return;
    lastSample = now;
    if (panel) sampleScene(panel);
  }

  return { sample };
}
