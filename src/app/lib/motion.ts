export const liteModeQuery = "(max-width: 767px), (hover: none) and (pointer: coarse), (prefers-reduced-motion: reduce)";

export function hasLiteHardware({ hardwareConcurrency, deviceMemory }: {
  hardwareConcurrency?: number;
  deviceMemory?: number;
}): boolean {
  return (typeof hardwareConcurrency === "number" && hardwareConcurrency <= 4)
    || (typeof deviceMemory === "number" && deviceMemory <= 4);
}

export function isLiteMode(): boolean {
  return typeof window === "undefined"
    || hasLiteHardware(window.navigator)
    || window.matchMedia(liteModeQuery).matches;
}
