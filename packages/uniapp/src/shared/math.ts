export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function calculateIsClamped(value: number, min: number, max: number) {
  return Object.is(clamp(value, min, max), value)
}
