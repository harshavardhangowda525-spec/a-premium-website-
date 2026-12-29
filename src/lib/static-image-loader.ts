/** Points next/image at the resized copies made by scripts/build-static.mjs. */
export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/^\/images\/(.+)\.\w+$/, `/img/$1-${width}.webp`);
}
