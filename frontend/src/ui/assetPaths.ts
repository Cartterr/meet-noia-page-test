export const asset = (path: string): string => `/assets/${path}`;

export const assetPaths = {
  icons: asset("icons"),
  images: asset("images")
} as const;
