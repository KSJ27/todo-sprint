export const paths = {
  home: "/",
  items: {
    list: "/items",
    detail: (itemId: number) => `/items/${itemId}`,
  },
} as const;

export type PathKey = keyof typeof paths;
export type ItemPaths = typeof paths.items;
