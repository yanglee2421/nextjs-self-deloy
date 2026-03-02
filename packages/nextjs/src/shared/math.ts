export const clamp = (value: number, min: number, max: number) => {
  return Math.min(Math.max(value, min), max);
};

export const isClamped = (value: number, min: number, max: number) => {
  return Object.is(value, clamp(value, min, max));
};
