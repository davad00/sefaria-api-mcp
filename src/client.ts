const BASE_URL = "https://www.sefaria.org/api";

export interface TextOptions {
  version?: string;
  language?: string;
  context?: number;
  pad?: boolean;
  sectionNames?: boolean;
}

export interface SearchOptions {
  q: string;
  limit?: number;
  categories?: string;
}

export class SefariaClient {
  private async fetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${BASE_URL}${endpoint}`);
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.append(key, value);
    }
    
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Sefaria API error: ${response.status} ${response.statusText}`);
    }
    return await response.json() as T;
  }

  async getText(tref: string, options: TextOptions = {}): Promise<unknown> {
    const params: Record<string, string> = {};
    if (options.version) params.version = options.version;
    if (options.language) params.lang = options.language;
    if (options.context) params.context = options.context.toString();
    if (options.pad !== undefined) params.pad = options.pad ? "1" : "0";
    if (options.sectionNames) params.sectionNames = "1";
    
    return this.fetch(`/v3/texts/${encodeURIComponent(tref)}`, params);
  }

  async getTextV1(tref: string, options: TextOptions = {}): Promise<unknown> {
    const params: Record<string, string> = {};
    if (options.version) params.v = options.version;
    if (options.language) params.lang = options.language;
    if (options.context) params.context = options.context.toString();
    if (options.pad !== undefined) params.pad = options.pad ? "1" : "0";
    
    return this.fetch(`/texts/${encodeURIComponent(tref)}`, params);
  }

  async getRandomText(): Promise<unknown> {
    return this.fetch("/texts/random");
  }

  async getToc(): Promise<unknown> {
    return this.fetch("/index");
  }

  async getIndex(tref: string): Promise<unknown> {
    return this.fetch(`/v2/index/${encodeURIComponent(tref)}`);
  }

  async getShape(tref: string): Promise<unknown> {
    return this.fetch(`/shape/${encodeURIComponent(tref)}`);
  }

  async getRelated(tref: string): Promise<unknown> {
    return this.fetch(`/related/${encodeURIComponent(tref)}`);
  }

  async getLinks(tref: string): Promise<unknown> {
    return this.fetch(`/links/${encodeURIComponent(tref)}`);
  }

  async getTopics(topic: string): Promise<unknown> {
    return this.fetch(`/v2/topics/${encodeURIComponent(topic)}`);
  }

  async getAllTopics(): Promise<unknown> {
    return this.fetch("/topics");
  }

  async getTopicGraph(topic: string): Promise<unknown> {
    return this.fetch(`/topics/graph/${encodeURIComponent(topic)}`);
  }

  async getRecommendedTopics(tref: string): Promise<unknown> {
    return this.fetch(`/topics/rec/${encodeURIComponent(tref)}`);
  }

  async getRandomByTopic(topic: string): Promise<unknown> {
    return this.fetch(`/topics/random/${encodeURIComponent(topic)}`);
  }

  async getRefTopicLinks(tref: string): Promise<unknown> {
    return this.fetch(`/ref-topic-links/${encodeURIComponent(tref)}`);
  }

  async getTerms(terms: string[]): Promise<unknown> {
    return this.fetch("/terms", { t: terms.join(",") });
  }

  async getName(name: string): Promise<unknown> {
    return this.fetch(`/name/${encodeURIComponent(name)}`);
  }

  async findRefs(text: string): Promise<unknown> {
    const response = await fetch(`${BASE_URL}/findrefs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) {
      throw new Error(`Sefaria API error: ${response.status}`);
    }
    return response.json();
  }

  async search(options: SearchOptions): Promise<unknown> {
    const params: Record<string, string> = { q: options.q };
    if (options.limit) params.limit = options.limit.toString();
    if (options.categories) params.categories = options.categories;
    return this.fetch("/search", params);
  }

  async getLexicon(word: string): Promise<unknown> {
    return this.fetch(`/words/${encodeURIComponent(word)}`);
  }

  async getWordCompletion(prefix: string): Promise<unknown> {
    return this.fetch("/words/completion", { prefix });
  }

  async getCalendars(): Promise<unknown> {
    return this.fetch("/calendars");
  }

  async getNextRead(tref: string): Promise<unknown> {
    return this.fetch("/calendars/nextread", { reff: tref });
  }

  async getVersions(title: string): Promise<unknown> {
    return this.fetch(`/versions/${encodeURIComponent(title)}`);
  }

  async getLanguages(): Promise<unknown> {
    return this.fetch("/languages");
  }

  async getTranslations(lang: string): Promise<unknown> {
    return this.fetch(`/translations/${lang}`);
  }

  async getManuscripts(tref: string): Promise<unknown> {
    return this.fetch(`/manuscripts/${encodeURIComponent(tref)}`);
  }

  async getCategory(category: string): Promise<unknown> {
    return this.fetch(`/category/${encodeURIComponent(category)}`);
  }

  async getRelatedWebsites(tref: string): Promise<unknown> {
    return this.fetch(`/related/websites/${encodeURIComponent(tref)}`);
  }

  async getSocialMediaImage(tref: string): Promise<unknown> {
    return this.fetch("/imggen", { reff: tref });
  }
}

export const sefariaClient = new SefariaClient();
