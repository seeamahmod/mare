import type { Photo } from "../homes";

export type Block =
  | { kind: "h2"; text: string }
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "quote"; text: string; by: string }
  | { kind: "table"; caption: string; head: string[]; rows: string[][] }
  | { kind: "note"; text: string };

export type Article = {
  slug: string;
  title: string;
  category: string;
  minutes: number;
  date: string;
  dateLabel: string;
  excerpt: string;
  photo: Photo;
  author: string;
  related: { label: string; to: string };
  body: Block[];
};
