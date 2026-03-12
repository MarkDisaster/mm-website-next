import type { WP_REST_API_Post, WP_REST_API_Page } from "wp-types";

// Re-export wp-types for convenience
export type { WP_REST_API_Post, WP_REST_API_Page, WP_REST_API_Attachment } from "wp-types";

// Derived types used across components
export type PostContent = Pick<WP_REST_API_Post, "id" | "title" | "content" | "excerpt" | "featured_media" | "slug">;

export type PageContent = Pick<WP_REST_API_Page, "id" | "title" | "content" | "slug">;
