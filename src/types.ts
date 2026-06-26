/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

export interface SitemapEntry {
  id: string;
  path: string; // e.g., "/", "/about", "/blog"
  lastmod: string; // "YYYY-MM-DD"
  changefreq: ChangeFrequency;
  priority: number; // 0.0 to 1.0
}

export interface RobotsRule {
  id: string;
  userAgent: string; // e.g. "*", "Googlebot"
  type: 'Allow' | 'Disallow';
  path: string; // e.g. "/" or "/admin"
}

export interface ValidationIssue {
  type: 'success' | 'warning' | 'error';
  message: string;
  source: 'sitemap' | 'robots' | 'metadata' | 'both';
}

export interface OgMetaConfig {
  title: string;
  description: string;
  url: string;
  type: 'website' | 'article' | 'profile' | 'book' | 'music.song' | 'video.movie';
  siteName: string;
  imageUrl: string;
  imageAlt: string;
  twitterCard: 'summary' | 'summary_large_image' | 'app' | 'player';
  twitterSite: string;
  twitterCreator: string;
  keywords?: string;
  htmlLang?: string; // e.g. "en"
  ogLocale?: string; // e.g. "en_US"
  alternateLocales?: string[]; // e.g. ["es_ES", "fr_FR"]
}

export interface HreflangEntry {
  id: string;
  lang: string; // e.g. "es", "fr", "x-default"
  url: string; // e.g. "https://tfsbd.com/es/"
}

export interface AttachedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  content: string; // Base64 or plain string data
  isBinary: boolean;
}

