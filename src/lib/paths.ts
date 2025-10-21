export const paths = {
  home: "/",
  items: {
    list: "/items",
    detail: (itemId: string) => `/items/${itemId}`,
  },
} as const;

export type PathKey = keyof typeof paths;
export type ItemPaths = typeof paths.items;
