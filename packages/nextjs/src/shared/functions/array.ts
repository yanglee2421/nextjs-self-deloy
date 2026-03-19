export const atFirstOrThrow = <TElement, TError extends Error>(
  list: TElement[],
  createError?: () => TError,
): TElement => {
  const [element] = list;

  if (element) {
    return element;
  }

  if (typeof createError === "function") {
    throw createError();
  }

  throw new Error("Element not found.");
};
