export interface CDXRecord {
  urlkey: string;
  timestamp: string;
  url: string;
  mime: string;
  status: string;
  digest: string;
  length: string;
  offset: string;
  filename: string;
}

export interface SourcesResponse {
  sources: Record<string, string>;
}

export interface FetchCDXOptions {
  matchType?: "exact" | "prefix" | "host" | "domain";
  limit?: number;
  filter?: string;
}
