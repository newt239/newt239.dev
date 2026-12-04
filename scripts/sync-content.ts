/// <reference types="node" />

import { existsSync } from "node:fs";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { stringify } from "yaml";

import { apiUrl } from "../app/lib/links.ts";

const ROOT_DIR = join(import.meta.dirname, "..");
const WORKS_DIR = join(ROOT_DIR, "content", "works");
const IMAGES_DIR = join(ROOT_DIR, "public", "images");
const ARTICLE_LIST_PATH = join(ROOT_DIR, "app", "lib", "article-list.json");
const OG_DIR = join(ROOT_DIR, "public", "og");
const API_URL = process.env.CONTENT_API_URL ?? apiUrl;

type Work = {
  slug: string;
  title: string;
  description: string | null;
  period: string;
  tech: string[];
  github: string | null;
  url: string | null;
  order: number | null;
  images: { src: string; alt: string }[];
  body: string;
  createdAt: string;
  updatedAt: string;
};

const fetchOk = async (path: string) => {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`${API_URL}${path} の取得に失敗しました: HTTP ${response.status}`);
  }
  return response;
};

const works = (await (await fetchOk("/works")).json()) as Work[];

await rm(WORKS_DIR, { recursive: true, force: true });
await mkdir(WORKS_DIR, { recursive: true });
await Promise.all(
  works.map(({ slug, body, description, github, url, order, createdAt: _createdAt, updatedAt: _updatedAt, ...rest }) => {
    // OG 画像は手元でしか生成できないため、未生成の作品はサムネイルで代用する
    const ogImage = existsSync(join(OG_DIR, `works-${slug}.jpg`))
      ? `/og/works-${slug}.jpg`
      : `/images/${rest.images[0]!.src}`;
    const frontmatter = Object.fromEntries(
      Object.entries({ ...rest, description, github, url, order, ogImage }).filter(([, value]) => value !== null)
    );
    return writeFile(join(WORKS_DIR, `${slug}.md`), `---\n${stringify(frontmatter, { lineWidth: 0 })}---\n\n${body.trim()}\n`);
  })
);

const imageNames = new Set(
  works.flatMap((work) => [
    ...work.images.map((image) => image.src),
    ...[...work.body.matchAll(/\/images\/([^\s)"']+)/g)].map(([, name]) => name!),
  ])
);
await mkdir(IMAGES_DIR, { recursive: true });
for (const file of await readdir(IMAGES_DIR)) {
  if (!imageNames.has(file)) await rm(join(IMAGES_DIR, file));
}
await Promise.all(
  [...imageNames]
    .filter((name) => !existsSync(join(IMAGES_DIR, name)))
    .map(async (name) => {
      const response = await fetchOk(`/images/${encodeURIComponent(name)}`);
      await writeFile(join(IMAGES_DIR, name), Buffer.from(await response.arrayBuffer()));
    })
);

type Article = { title: string; url: string; date: string; tags: string[] };

// タグはまだサイトに表示しないため、一覧に必要な項目だけを書き出す
const articles = (await (await fetchOk("/articles")).json()) as Article[];
await writeFile(
  ARTICLE_LIST_PATH,
  `${JSON.stringify(articles.map(({ title, url, date }) => ({ title, url, date })), null, 2)}\n`,
);

console.log(
  `${API_URL} から作品 ${works.length} 件、画像 ${imageNames.size} 枚、記事 ${articles.length} 件を同期しました`,
);
