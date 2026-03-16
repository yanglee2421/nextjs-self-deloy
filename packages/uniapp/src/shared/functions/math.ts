export const clamp = (num: number, min: number, max: number) => {
  return Math.min(Math.max(num, min), max);
};
export const isClamped = (num: number, min: number, max: number) => {
  return Object.is(num, clamp(num, min, max));
};
