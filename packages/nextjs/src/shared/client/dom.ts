export const calculateIsEl = (el: unknown): el is Element => {
  return el instanceof Element;
};

export const calculateIsHTMLEl = (el: unknown): el is HTMLElement => {
  return el instanceof HTMLElement;
};
