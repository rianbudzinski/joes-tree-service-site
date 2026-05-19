import { clsx, type ClassValue } from "clsx";
import { imageSrc, type ImageSource } from "@/lib/images";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function staticSrc(src: ImageSource): string {
  return imageSrc(src);
}

export type { ImageSource };
