"use client";

import type { ImageLoaderProps } from "next/image";

// Serve prepared local variants, preserving responsive images without a paid image service.
const variants: Record<string, readonly [number, string][]> = {
  "/images/hero-phone.webp": [[400, "/images/hero-phone-400.webp"], [800, "/images/hero-phone.webp"]],
  "/images/zebra-yellow.png": [[512, "/images/zebra-yellow-512.png"]],
};
for (const name of ["banking-detail", "inclusion", "merchant"]) {
  variants[`/images/${name}.webp`] = [[768, `/images/${name}-768.webp`], [1440, `/images/${name}-1440.webp`], [1848, `/images/${name}.webp`]];
}
for (const name of ["mohammed-santuraki", "abdulmumin-ibrahim", "isa-aliyushata", "andrew-edoja"]) {
  variants[`/images/${name}.webp`] = [[450, `/images/${name}-450.webp`], [900, `/images/${name}.webp`]];
}

export default function localImageLoader({ src, width }: ImageLoaderProps): string {
  if (src === "/images/brand-icon.png") return src;
  const choices = variants[src];
  // Reject unknown sources rather than turning this into a remote fetch or URL rewriting service.
  if (!choices) throw new Error("Image source has no approved local variants");
  return (choices.find(([size]) => size >= width) ?? choices[choices.length - 1])[1];
}
