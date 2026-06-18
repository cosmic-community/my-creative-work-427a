export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface SocialLink {
  platform?: string;
  url?: string;
}

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    description?: string;
    content?: string;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    category?: string;
    client?: string;
    project_url?: string;
  };
}

export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    bio?: string;
    profile_photo?: CosmicImage;
    skills?: string[];
    resume?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Contact extends CosmicObject {
  type: 'contact';
  metadata: {
    email?: string;
    phone?: string;
    location?: string;
    social_links?: SocialLink[] | Record<string, string>;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}