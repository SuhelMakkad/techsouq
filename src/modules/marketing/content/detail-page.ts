import type { ImageMetadata } from 'astro';

export interface DetailPage {
  slug: string;
  title: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;

  heading: string;
  metaDescription: string;
  intro: string;

  sections: {
    heading: string;
    intro: string;
    points: { title: string; description: string }[];
  }[];

  example: { heading: string; paragraphs: string[] };
  questions: { question: string; answer: string }[];
  guides: string[];
}

export interface ServiceDetail extends DetailPage {
  theme: 'plain' | 'tint' | 'mist';
}

export interface ProcessDetail extends DetailPage {
  deliverable: string;
}
