import type { Article } from "../types/article";
import mockArticles from "./mock/articles.json";
import { matchesQuery } from "../utils/matchesQuery";
import mockStations from "./mock/radioStations.json";
import type { RadioStation } from "../types/radioStation";
import { fetchDirectoryStations } from "./api/radioBrowser";
import { readStationCache, writeStationCache } from "./stationCache";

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

function getFeaturedStations(): RadioStation[] {
  return (mockStations as RadioStation[]).map((s) => ({ ...s, featured: true }));
}

export function getInstantRadioStations(): RadioStation[] {
  const cached = readStationCache();
  return [...getFeaturedStations(), ...(cached?.stations ?? [])];
}

export async function getRadioStations(): Promise<RadioStation[]> {
  const featured = getFeaturedStations();
  try {
    const directory = await fetchDirectoryStations(featured);
    writeStationCache(directory);
    return [...featured, ...directory];
  } catch {
    return getInstantRadioStations();
  }
}