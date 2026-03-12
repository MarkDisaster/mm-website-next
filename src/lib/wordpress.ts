import type {
  WP_REST_API_Post,
  WP_REST_API_Posts,
  WP_REST_API_Page,
  WP_REST_API_Pages,
  WP_REST_API_Attachment,
} from "wp-types";

const API_URL = process.env.WORDPRESS_API_URL;

if (!API_URL) {
  throw new Error("WORDPRESS_API_URL environment variable is not set");
}

type FetchOptions = {
  revalidate?: number;
  tags?: string[];
};

async function wpFetch<T>(
  endpoint: string,
  params?: Record<string, string | number>,
  options: FetchOptions = {}
): Promise<T> {
  const url = new URL(`${API_URL}${endpoint}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, String(value));
    }
  }

  const res = await fetch(url.toString(), {
    next: {
      revalidate: options.revalidate ?? 60,
      tags: options.tags,
    },
  });

  if (!res.ok) {
    throw new Error(`WordPress API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// Posts

export async function getPost(id: number) {
  return wpFetch<WP_REST_API_Post>(`/posts/${id}`);
}

export async function getPostsByCategory(
  category: number,
  options?: { perPage?: number; order?: "asc" | "desc" }
) {
  return wpFetch<WP_REST_API_Posts>("/posts", {
    categories: category,
    ...(options?.perPage && { per_page: options.perPage }),
    ...(options?.order && { order: options.order }),
  });
}

// Pages

export async function getPageBySlug(slug: string) {
  const pages = await wpFetch<WP_REST_API_Pages>("/pages", { slug });
  return pages[0] ?? null;
}

// Media

export async function getMedia(id: number) {
  return wpFetch<WP_REST_API_Attachment>(`/media/${id}`, undefined, {
    revalidate: 3600,
  });
}

type MediaSize = {
  source_url: string;
  width: number;
  height: number;
};

export function getMediaUrl(media: WP_REST_API_Attachment): string | null {
  const sizes = media.media_details?.sizes as Record<string, MediaSize> | undefined;
  return sizes?.full?.source_url ?? media.source_url ?? null;
}

export const CATEGORY_PROJECTS = 2;
export const CATEGORY_SERVICES = 6;
