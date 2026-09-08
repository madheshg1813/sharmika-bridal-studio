/**
 * Shared between next.config.ts and lib/image-loader.ts so the allowlist and
 * the loader can never drift apart.
 *
 * Next's built-in loader silently snaps `quality` to the nearest allowed value.
 * A custom loader does not, so ours has to do it explicitly — otherwise a
 * component asking for quality={90} produces a q=90 URL that the optimizer
 * rejects with a 404.
 */
export const IMAGE_QUALITIES = [74, 78, 82, 88, 92] as const;

export const DEVICE_SIZES = [360, 420, 640, 768, 1024, 1280, 1600] as const;
export const IMAGE_SIZES = [120, 180, 240, 320, 430] as const;

export function snapQuality(q: number | undefined): number {
  const target = q ?? 78;
  return IMAGE_QUALITIES.reduce((best, v) =>
    Math.abs(v - target) < Math.abs(best - target) ? v : best,
  );
}
