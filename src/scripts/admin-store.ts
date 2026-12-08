import {
  featuredProjects as defaultProjects,
  latestArticles as defaultArticles,
  type FeaturedProject,
  type LatestArticle,
} from "@/data/home";

export const PROJECTS_STORAGE_KEY = "portfolio_admin_projects";
export const ARTICLES_STORAGE_KEY = "portfolio_admin_articles";

export function loadProjects(): FeaturedProject[] {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return [...defaultProjects];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to default data if storage is unavailable or malformed
  }
  return [...defaultProjects];
}

export function saveProjects(projects: FeaturedProject[]): void {
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
}

export function loadArticles(): LatestArticle[] {
  try {
    const raw = localStorage.getItem(ARTICLES_STORAGE_KEY);
    if (!raw) return [...defaultArticles];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to default data if storage is unavailable or malformed
  }
  return [...defaultArticles];
}

export function saveArticles(articles: LatestArticle[]): void {
  localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
}

export function resetAllAdminData(): {
  projects: FeaturedProject[];
  articles: LatestArticle[];
} {
  localStorage.removeItem(PROJECTS_STORAGE_KEY);
  localStorage.removeItem(ARTICLES_STORAGE_KEY);
  return {
    projects: [...defaultProjects],
    articles: [...defaultArticles],
  };
}

export function buildExportJson(projects: FeaturedProject[], articles: LatestArticle[]): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      featuredProjects: projects,
      latestArticles: articles,
    },
    null,
    2,
  );
}

export function buildTypeScriptSnippet(
  projects: FeaturedProject[],
  articles: LatestArticle[],
): string {
  return `export const featuredProjects: FeaturedProject[] = ${JSON.stringify(projects, null, 2)};\n\nexport const latestArticles: LatestArticle[] = ${JSON.stringify(articles, null, 2)};`;
}
