/** Bundler-agnostic image import (Vite URL string or Next StaticImageData). */
export type ImageSource = string | { src: string };

export function imageSrc(src: ImageSource): string {
  return typeof src === "string" ? src : src.src;
}
