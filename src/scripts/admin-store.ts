import {
  featuredProjects as defaultProjects,
  latestArticles as defaultArticles,
  type FeaturedProject,
  type LatestArticle,
} from "@/data/home";

export const PROJECTS_STORAGE_KEY = "portfolio_admin_projects";
export const ARTICLES_STORAGE_KEY = "portfolio_admin_articles";
export const AUTH_HASH_KEY = "portfolio_admin_auth_hash";
export const AUTH_SALT_KEY = "portfolio_admin_auth_salt";
export const AUTH_SESSION_KEY = "portfolio_admin_unlocked";

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function hasAdminPassword(): boolean {
  try {
    return Boolean(localStorage.getItem(AUTH_HASH_KEY) && localStorage.getItem(AUTH_SALT_KEY));
  } catch {
    return false;
  }
}

export function isAdminSessionUnlocked(): boolean {
  try {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function lockAdminSession(): void {
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function setAdminPassword(password: string): Promise<void> {
  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const salt = Array.from(saltBytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const hash = await sha256Hex(`${salt}:${password}`);
  localStorage.setItem(AUTH_SALT_KEY, salt);
  localStorage.setItem(AUTH_HASH_KEY, hash);
  sessionStorage.setItem(AUTH_SESSION_KEY, "1");
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const salt = localStorage.getItem(AUTH_SALT_KEY);
  const storedHash = localStorage.getItem(AUTH_HASH_KEY);
  if (!salt || !storedHash) return false;
  const candidate = await sha256Hex(`${salt}:${password}`);
  const valid = candidate === storedHash;
  if (valid) {
    sessionStorage.setItem(AUTH_SESSION_KEY, "1");
  }
  return valid;
}

export function clearAdminPassword(): void {
  localStorage.removeItem(AUTH_HASH_KEY);
  localStorage.removeItem(AUTH_SALT_KEY);
  sessionStorage.removeItem(AUTH_SESSION_KEY);
}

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

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const ALLOWED_TAGS = new Set([
  "P",
  "BR",
  "H2",
  "H3",
  "STRONG",
  "B",
  "EM",
  "I",
  "U",
  "UL",
  "OL",
  "LI",
  "BLOCKQUOTE",
  "CODE",
  "PRE",
  "A",
]);

/**
 * Sanitizes rich-text HTML produced by the WYSIWYG editor before saving or rendering.
 */
export function sanitizeRichHtml(dirtyHtml: string): string {
  if (typeof DOMParser === "undefined") return dirtyHtml;
  const parser = new DOMParser();
  const doc = parser.parseFromString(dirtyHtml, "text/html");

  const cleanNode = (node: Node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        if (!ALLOWED_TAGS.has(el.tagName)) {
          if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.tagName === "IFRAME") {
            el.remove();
            continue;
          }
          // Unwrap disallowed formatting wrappers (e.g. span/div/font) while preserving text
          cleanNode(el);
          const frag = doc.createDocumentFragment();
          while (el.firstChild) frag.appendChild(el.firstChild);
          el.replaceWith(frag);
          continue;
        }

        // Strip all attributes except safe href on <a>
        for (const attr of Array.from(el.attributes)) {
          if (el.tagName === "A" && attr.name === "href") {
            const val = attr.value.trim();
            if (!/^(https?:\/\/|\/|#)/i.test(val)) {
              el.removeAttribute("href");
            }
          } else {
            el.removeAttribute(attr.name);
          }
        }
        if (el.tagName === "A" && el.hasAttribute("href")) {
          const href = el.getAttribute("href") || "";
          if (/^https?:\/\//i.test(href)) {
            el.setAttribute("target", "_blank");
            el.setAttribute("rel", "noopener noreferrer");
          }
        }
        cleanNode(el);
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}

export function stripHtmlToText(html: string): string {
  if (typeof DOMParser === "undefined") return html.replace(/<[^>]*>/g, " ");
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

export const STATIC_ARTICLE_SLUGS = new Set(defaultArticles.map((a) => a.slug));

export function getArticleUrl(article: LatestArticle): string {
  const slug = article.slug || slugify(article.title) || "artikel";
  if (STATIC_ARTICLE_SLUGS.has(slug)) {
    return `/artikel/${slug}`;
  }
  return `/artikel/baca?slug=${encodeURIComponent(slug)}`;
}
