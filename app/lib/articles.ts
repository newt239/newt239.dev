import articles from "./article-list.json" with { type: "json" };
import { socialLinks } from "./links.ts";

type Article = {
  title: string;
  url: string;
  date: string;
};

type ArticleSite = { name: string; logo?: string; logoOnDark?: string };

const articleSites: (ArticleSite & { prefix: string })[] = [
  { prefix: "https://qiita.com/", name: "Qiita", logo: socialLinks.qiita.logo },
  { prefix: "https://zenn.dev/", name: "Zenn", logo: socialLinks.zenn.logo },
  {
    prefix: socialLinks.hatena.href,
    name: "はてな",
    logo: socialLinks.hatena.logo,
    logoOnDark: socialLinks.hatena.logoOnDark,
  },
  { prefix: "https://developers.cyberagent.co.jp/", name: "CyberAgent" },
];

const otherSite: ArticleSite = { name: "その他" };

export const articleSite = (url: string): ArticleSite =>
  articleSites.find((site) => url.startsWith(site.prefix)) ?? otherSite;

// scripts/sync-content.ts が api.newt239.dev から生成する
export const articleList: Article[] = articles;
