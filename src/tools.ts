import { sefariaClient } from "./client.js";

export const tools = [
  {
    name: "get_text",
    description: "Retrieve a specific text passage from Sefaria by reference (e.g., 'Genesis 1:1', 'Shabbat 2b:10', 'Exodus 20:2-6'). This is the primary way to get text content for citations and study.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference (e.g., 'Genesis 1:1', 'Shabbat 2b', 'Mishnah Avot 1:1'). Can be a verse, chapter, daf, or mishnah.",
        },
        version: {
          type: "string",
          description: "Optional: Specific version/translation to retrieve (e.g., 'Onkelos', 'Sefaria Community Translation'). If not specified, returns default version.",
        },
        language: {
          type: "string",
          description: "Optional: Language code - 'en' for English, 'he' for Hebrew. Default is English.",
          enum: ["en", "he"],
        },
        context: {
          type: "number",
          description: "Optional: Number of surrounding sections to include for context. Default is 0.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_text_v1",
    description: "Legacy v1 text endpoint. Use get_text instead when possible.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
        version: {
          type: "string",
          description: "Optional: Specific version.",
        },
        language: {
          type: "string",
          description: "Optional: Language code ('en' or 'he').",
          enum: ["en", "he"],
        },
        context: {
          type: "number",
          description: "Optional: Number of surrounding sections.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_random_text",
    description: "Get a random text segment from the Sefaria library. Useful for daily study suggestions or testing.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_toc",
    description: "Get the Table of Contents - a hierarchical list of all available texts in Sefaria organized by category (Torah, Neviim, Ketuvim, Talmud, etc.). Note: This is a large response (~4MB) and mostly static - consider caching.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_index",
    description: "Get metadata about a specific text (its structure, available versions, categories, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text title (e.g., 'Genesis', 'Shabbat', 'Mishnah Avot').",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_shape",
    description: "Get the structure/shape of a text (number of chapters, sections, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_related",
    description: "Get all content related to a specific reference - links, sheets, notes, media, manuscripts, and topics. Comprehensive way to find connected material.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_links",
    description: "Get textual links to other sources (e.g., commentaries, parallel passages).",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_topics",
    description: "Get details about a specific topic in Sefaria's topic system.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The topic slug (e.g., 'Torah', 'Shabbat', 'Mitzvah').",
        },
      },
      required: ["topic"],
    },
  },
  {
    name: "get_all_topics",
    description: "Get a list of all topics in Sefaria's topic system.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_topic_graph",
    description: "Get the topic graph showing relationships between topics.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The topic slug.",
        },
      },
      required: ["topic"],
    },
  },
  {
    name: "get_recommended_topics",
    description: "Get recommended topics related to a specific text reference.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_random_by_topic",
    description: "Get a random text segment related to a specific topic.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The topic slug.",
        },
      },
      required: ["topic"],
    },
  },
  {
    name: "get_ref_topic_links",
    description: "Get topic links for a specific text reference.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_terms",
    description: "Get information about specific terms (Rabbis, concepts, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        terms: {
          type: "array",
          items: { type: "string" },
          description: "Array of term names to look up.",
        },
      },
      required: ["terms"],
    },
  },
  {
    name: "get_name",
    description: "Get information about a specific name in Sefaria (Rabbi, place, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "The name to look up.",
        },
      },
      required: ["name"],
    },
  },
  {
    name: "find_refs",
    description: "Parse text to find all Sefaria references within it. Useful for extracting citations from a piece of text or converting modern references to traditional ones.",
    inputSchema: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "The text to parse for references.",
        },
      },
      required: ["text"],
    },
  },
  {
    name: "search",
    description: "Full-text search across the Sefaria library. Returns matching passages with relevance scoring.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "The search query.",
        },
        limit: {
          type: "number",
          description: "Optional: Maximum number of results (default 20).",
        },
        categories: {
          type: "string",
          description: "Optional: Filter by categories (e.g., 'Torah,Talmud').",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_lexicon",
    description: "Look up a Hebrew word in the Sefaria lexicon. Returns definitions, translations, and related words.",
    inputSchema: {
      type: "object",
      properties: {
        word: {
          type: "string",
          description: "The Hebrew word to look up.",
        },
      },
      required: ["word"],
    },
  },
  {
    name: "get_word_completion",
    description: "Get autocomplete suggestions for Hebrew words.",
    inputSchema: {
      type: "object",
      properties: {
        prefix: {
          type: "string",
          description: "The Hebrew prefix to autocomplete.",
        },
      },
      required: ["prefix"],
    },
  },
  {
    name: "get_calendars",
    description: "Get today's Torah readings according to the Jewish calendar (daily readings, parashat haShavua, holidays, etc.).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_next_read",
    description: "Get the next recommended reading based on a reference.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_versions",
    description: "Get all available versions/translations for a specific text.",
    inputSchema: {
      type: "object",
      properties: {
        title: {
          type: "string",
          description: "The text title.",
        },
      },
      required: ["title"],
    },
  },
  {
    name: "get_languages",
    description: "Get list of all languages available in Sefaria.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_translations",
    description: "Get all translations available in a specific language.",
    inputSchema: {
      type: "object",
      properties: {
        lang: {
          type: "string",
          description: "Language code (e.g., 'en', 'he', 'es', 'fr').",
        },
      },
      required: ["lang"],
    },
  },
  {
    name: "get_manuscripts",
    description: "Get manuscript variants for a specific text reference.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
  {
    name: "get_category",
    description: "Get all texts in a specific category.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "The category name (e.g., 'Torah', 'Talmud', 'Mishnah').",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "get_related_websites",
    description: "Get related web pages for a specific text reference.",
    inputSchema: {
      type: "object",
      properties: {
        tref: {
          type: "string",
          description: "The text reference.",
        },
      },
      required: ["tref"],
    },
  },
];

export async function handleToolCall(name: string, args: Record<string, unknown>): Promise<unknown> {
  switch (name) {
    case "get_text":
      return sefariaClient.getText(args.tref as string, {
        version: args.version as string | undefined,
        language: args.language as "en" | "he" | undefined,
        context: args.context as number | undefined,
      });
    case "get_text_v1":
      return sefariaClient.getTextV1(args.tref as string, {
        version: args.version as string | undefined,
        language: args.language as "en" | "he" | undefined,
        context: args.context as number | undefined,
      });
    case "get_random_text":
      return sefariaClient.getRandomText();
    case "get_toc":
      return sefariaClient.getToc();
    case "get_index":
      return sefariaClient.getIndex(args.tref as string);
    case "get_shape":
      return sefariaClient.getShape(args.tref as string);
    case "get_related":
      return sefariaClient.getRelated(args.tref as string);
    case "get_links":
      return sefariaClient.getLinks(args.tref as string);
    case "get_topics":
      return sefariaClient.getTopics(args.topic as string);
    case "get_all_topics":
      return sefariaClient.getAllTopics();
    case "get_topic_graph":
      return sefariaClient.getTopicGraph(args.topic as string);
    case "get_recommended_topics":
      return sefariaClient.getRecommendedTopics(args.tref as string);
    case "get_random_by_topic":
      return sefariaClient.getRandomByTopic(args.topic as string);
    case "get_ref_topic_links":
      return sefariaClient.getRefTopicLinks(args.tref as string);
    case "get_terms":
      return sefariaClient.getTerms(args.terms as string[]);
    case "get_name":
      return sefariaClient.getName(args.name as string);
    case "find_refs":
      return sefariaClient.findRefs(args.text as string);
    case "search":
      return sefariaClient.search({
        q: args.query as string,
        limit: args.limit as number | undefined,
        categories: args.categories as string | undefined,
      });
    case "get_lexicon":
      return sefariaClient.getLexicon(args.word as string);
    case "get_word_completion":
      return sefariaClient.getWordCompletion(args.prefix as string);
    case "get_calendars":
      return sefariaClient.getCalendars();
    case "get_next_read":
      return sefariaClient.getNextRead(args.tref as string);
    case "get_versions":
      return sefariaClient.getVersions(args.title as string);
    case "get_languages":
      return sefariaClient.getLanguages();
    case "get_translations":
      return sefariaClient.getTranslations(args.lang as string);
    case "get_manuscripts":
      return sefariaClient.getManuscripts(args.tref as string);
    case "get_category":
      return sefariaClient.getCategory(args.category as string);
    case "get_related_websites":
      return sefariaClient.getRelatedWebsites(args.tref as string);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
