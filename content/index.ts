import { CHURCHES } from "./churches";
import { GUIDES } from "./guides";
import { PAGES } from "./pages";
import { SAMPLES } from "./samples";

export const ARTICLES = [...PAGES, SAMPLES, CHURCHES, ...GUIDES];

export const articleByPath = (path: string) => ARTICLES.find((article) => article.path === path);
