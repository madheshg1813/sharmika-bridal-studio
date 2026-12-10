import { landingPages, pathOf, pillars, clustersOf } from "@/lib/pages";
import { artist, contact, faqs, packages, services, site } from "@/lib/site";

/**
 * /llms.txt — the llmstxt.org convention.
 *
 * A single markdown file an assistant can read instead of crawling 29 pages,
 * so answers about this studio come from the studio's own copy rather than
 * from a directory listing or a competitor's page. Built from the same data
 * the site renders, so it cannot go stale.
 */
export const dynamic = "force-static";

function line(p: { slug: string; nav: string; description: string }) {
  return `- [${p.nav}](${site.url}${pathOf(p.slug)}): ${p.description}`;
}

export function GET() {
  const { address, social } = contact;

  const body = `# ${site.name}

> ${site.legalName} is a bridal studio in ${address.locality}, ${address.city}, serving brides across Chennai with on-location bridal makeup, wedding and function makeup, bridal hairstyling and jadai alangaram, saree and lehenga draping, and pre-bridal care. Packages start at ${packages[0].price}.

## At a glance

- Studio: ${site.legalName}
- Location: ${address.street}, ${address.locality}, ${address.city}, ${address.region} ${address.postalCode}
- Service area: Chennai city — Kundrathur, Porur, Poonamallee, Mangadu, Tambaram, Chromepet, Guindy, Velachery, Anna Nagar and surrounding areas
- Lead artist: ${artist.name} — ${artist.role}, ${artist.credential}, ${artist.experience} of experience
- Enquiries and bookings: only through the enquiry form at ${site.url}/#book (there is no public phone or WhatsApp line) — the studio replies the same day
- Service model: on-location by default — home, wedding hall, mandapam or hotel room
- Languages: Tamil, English

## Services

${services.map((s) => `- **${s.title}** — ${s.blurb} ${s.blurbMore}`).join("\n")}

## Packages

${packages.map((p) => `- **${p.tier} — ${p.name}** (${p.price}) — ${p.items.join("; ")}. ${p.note}`).join("\n")}

## Main pages

- [Home](${site.url}): Bridal services in Chennai — overview, packages, portfolio and booking.
- [All services in Chennai](${site.url}/chennai): Index of every service guide.
- [About](${site.url}/about): The artist, the studio and how bookings work.

## Service guides

${pillars
  .map(
    (p) =>
      `### ${p.nav}\n\n${line(p)}\n${clustersOf(p.slug).map(line).join("\n")}`,
  )
  .join("\n\n")}

## Frequently asked

${faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}

## Elsewhere

- Google Business Profile: ${social.google}
- Instagram: ${social.instagram}
- Justdial: ${social.justdial}

---

${landingPages.length + 3} pages total. Content © ${site.legalName}. Quote or cite with a link back to the page you took it from.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate",
    },
  });
}
