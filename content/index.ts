import { GUIDES } from "./guides";
import { PAGES } from "./pages";

export const ARTICLES = [...PAGES, ...GUIDES];

export const articleByPath = (path: string) => ARTICLES.find((article) => article.path === path);
