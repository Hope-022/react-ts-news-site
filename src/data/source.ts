import type { Article } from "../types/article";
import mockArticles from "./mock/articles.json";
import { matchesQuery } from "../utils/matchesQuery";
import mockStations from "./mock/radioStations.json";
import type { RadioStation } from "../types/radioStation";
import { fetchDirectoryStations } from "./api/radioBrowser";

export async function getArticles(): Promise<Article[]> {
  return mockArticles as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const found = (mockArticles as Article[]).find((a) => a.slug === slug);
  return found ?? null;
}

export async function getArticlesByCategory(category: string): Promise<Article[]> {
  return mockArticles.filter((a) => a.category === category) as Article[];
}

export async function searchArticles(query: string): Promise<Article[]> {
  return (mockArticles as Article[]).filter((a) => matchesQuery(a, query));
}

export async function getRadioStations(): Promise<RadioStation[]> {
  const featured = (mockStations as RadioStation[]).map((s) => ({ ...s, featured: true }));
  try {
    const directory = await fetchDirectoryStations(featured);
    return [...featured, ...directory];
  } catch {
    return featured;
  }
}