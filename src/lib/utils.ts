import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const oklchAlpha = (color: string, alpha: string): string =>
  color.replace(")", ` / ${alpha})`);
