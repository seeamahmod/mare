import sizes from "./image-sizes.json";

export type ImageName = keyof typeof sizes;

const urls = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });
const url = (file: string) => urls[`../assets/img/${file}.webp`];

/** Every photo is stored twice: full size and 720px wide for phones. */
export const image = (name: ImageName) => {
  const [width, height] = sizes[name];
  const src = url(name);
  return { src, srcSet: `${url(`${name}-720`)} 720w, ${src} ${width}w`, width, height };
};
