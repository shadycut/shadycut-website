# GEO: AI crawler configuration (shadycut.com, public marketing site)

Status as of 2026-12-01. Scope: the public marketing website only. No application, API or authentication settings were reviewed or changed.

## Intended policy

| Category | Policy |
|---|---|
| AI Search | Allow |
| AI User Agents (Agents) | Allow |
| AI Training | Block (Disallow) |
| Existing protections (Bot Fight Mode, WAF, managed rules) | Unchanged |

## Configuration applied (Cloudflare, AI Crawl Control, by the Product Owner)

- Search: Allow
- Training: Disallow
- Agents: Allow (personal agents from Anthropic, OpenAI, Google and Meta: Allow)
- Bot Preference Sync: enabled

No bypass rules were created. No security feature was disabled.

## Live verification (synthetic user-agent tests, `curl` from a Hungarian ISP)

These tests set only the User-Agent header. They do not come from the crawlers' own IP ranges, so they show how the site treats a given user-agent string, not whether the genuine crawler can reach it.

| User-Agent | HTTP status |
|---|---|
| Googlebot, bingbot | 200 |
| OAI-SearchBot, ChatGPT-User | 200 |
| Claude-SearchBot, Claude-User | 200 |
| Perplexity-User | 200 |
| GPTBot, ClaudeBot, anthropic-ai, CCBot, Bytespider (training) | 403 (intended) |
| PerplexityBot | 403 |

Live robots.txt: `Content-Signal: search=yes, ai-train=no, use=reference`, a Disallow list limited to training and data-collection crawlers, `Disallow: /templates/` for `*`, and `Sitemap: https://shadycut.com/sitemap.xml`. The search and user agents above are not listed.

All nine evergreen pages return 200, carry no `noindex` meta or `X-Robots-Tag`, and are in the 28-URL sitemap.

## Finding: source of the synthetic PerplexityBot 403

Cloudflare Security Events:

- Ruleset: Cloudflare Bot Management rules for all plans
- Rule: Block AI training crawlers for Bot Preference Sync disallow
- Rule ID: `6f906b86376f49cea265be5acc45b807`
- Request origin: a Hungarian ISP, i.e. our own synthetic test.

The 403 comes from the Bot Preference Sync rule that enforces the Training: Disallow policy. It is not Bot Fight Mode, a WAF custom rule or a manual block. The synthetic `PerplexityBot` user-agent string was matched by this rule.

## What this does and does not show

- Shown: a request that claims to be PerplexityBot is blocked by the training-crawler enforcement rule.
- Not shown: whether the genuine PerplexityBot (from Perplexity's own infrastructure) is blocked. A spoofed user-agent from a home ISP is not equivalent to the real crawler, and Cloudflare may treat verified and unverified requests differently.
- Not established: how Cloudflare classifies the genuine PerplexityBot in its taxonomy. The rule that fired suggests the user-agent string falls into the training category covered by Disallow, but that is an inference from one synthetic request.

## Outstanding verification item

**Genuine PerplexityBot accessibility is unverified.** Record only; no change is made now.

How to close it later, without bypass rules or security downgrades:
1. Check Security Events and AI Crawl Control crawler logs for real PerplexityBot requests (Perplexity's published IP ranges) and their outcome.
2. If the genuine crawler is blocked by the same rule, review its category in AI Crawl Control. A per-crawler Allow there is a policy decision for the Product Owner and is not a user-agent-only security bypass.
3. Re-run the live checks above.

## Decisions

- No Cloudflare security settings were modified in this task.
- No bypass or user-agent allow rules were created.
- GEO configuration task closed, with the item above as the only open verification.
