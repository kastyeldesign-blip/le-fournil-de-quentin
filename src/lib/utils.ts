import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Local copy of an Unsplash photo (public/images/<id>.jpg). */
export const photo = (id: string, _w?: number) => `./images/${id}.jpg`
