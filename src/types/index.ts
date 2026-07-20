export interface Project {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  coverImage: string;
  previewVideo: string;
  fullVideo: string;
  description: string;
  tools: string[];
  client: string;
  role: string;
  year: string;
  duration: string;
  tags: string[];
  featured: boolean;
  galleryImages: string[];
}
