import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Nothing on this site is private, so everything is open — including to the
 * assistant crawlers, which are named explicitly rather than left to the
 * wildcard. Several of them (GPTBot, ClaudeBot, PerplexityBot) treat an
 * unlisted user-agent conservatively, and for a local business being quotable
 * inside an AI answer is worth as much as a blue link. See /llms.txt for the
 * summarised version of the site they are pointed at.
 */
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Bytespider",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_AGENTS, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
