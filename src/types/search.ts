/**
 * Search namespace types
 */

export type SearchEngine = 'bing' | 'google' | 'brave' | 'ddg';
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

export interface SearchResult {
  rank: number;
  title: string;
  url: string;
  snippet?: string;
}

export interface WebSearchResponse {
  results: SearchResult[];
  raw?: any;
}

export interface FetchResponse {
  status: number;
  headers: Record<string, string>;
  body_text?: string;
  json?: any;
  binary?: boolean;
  size?: number;
}

export interface ExtractTarget {
  url?: string;
  body_text?: string;
}

export interface ExtractRules {
  css?: string[];
  xpath?: string[];
  boilerplate?: boolean;
}

export interface ExtractResponse {
  fields?: Record<string, any>;
  text?: string;
  links?: Array<{ url: string; title?: string }>;
}

export interface CrawlPage {
  url: string;
  status: number;
  title?: string;
  text_excerpt?: string;
}

export interface CrawlResponse {
  pages: CrawlPage[];
  next_cursor?: string;
}
