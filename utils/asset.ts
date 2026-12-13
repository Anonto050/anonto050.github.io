// Prefix a file in /public with the GitHub Pages base path.
// next/link and next/image handle basePath themselves; plain <a>/<img> do not.
export const asset = (path: string): string =>
	`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
