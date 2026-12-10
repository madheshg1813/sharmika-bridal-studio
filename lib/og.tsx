import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { contact, site } from "./site";

/**
 * Open Graph cards.
 *
 * The pages used to hand their 912×1368 hero photo straight to `og:image`.
 * Portrait art in a 1.91:1 slot gets centre-cropped to a band across the
 * bride's shoulders — on WhatsApp, which is how most of this studio's links
 * actually travel, the preview was unreadable. These are drawn at the 1200×630
 * the platforms ask for, with the photo kept whole on one side and the page's
 * own words on the other.
 */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

const PLUM = "#33172A";
const PLUM_2 = "#442038";
const ORANGE = "#DB5209";
const CREAM = "#FFFBF8";

/** Photos live in the repo, so this is a disk read at build — no network. */
async function dataUri(src: string): Promise<string | null> {
  try {
    const file = await readFile(path.join(process.cwd(), "public", src));
    const ext = path.extname(src).slice(1).toLowerCase();
    const mime = ext === "png" ? "image/png" : "image/jpeg";
    return `data:${mime};base64,${file.toString("base64")}`;
  } catch {
    // A missing photo must not fail the whole build; the card renders without it.
    return null;
  }
}

export type OgCard = {
  /** Small line above the title. */
  eyebrow: string;
  /** The headline. Kept short — this is rendered at ~58px. */
  title: string;
  /** One supporting line. */
  subtitle?: string;
  /** Path under /public, e.g. "/img/bridal-hd-makeup.jpg". */
  image: string;
};

export async function ogCard({ eyebrow, title, subtitle, image }: OgCard) {
  const photo = await dataUri(image);
  const logo = await dataUri("/img/logo-mark.png");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PLUM,
          color: CREAM,
          fontFamily: "sans-serif",
        }}
      >
        {/* ---- words ---- */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: photo ? 730 : 1200,
            padding: "58px 56px",
            background: `linear-gradient(135deg, ${PLUM} 0%, ${PLUM_2} 100%)`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 21,
                letterSpacing: 2.4,
                textTransform: "uppercase",
                color: "#F7B98F",
              }}
            >
              <div style={{ display: "flex", width: 34, height: 3, background: ORANGE }} />
              {eyebrow}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: title.length > 46 ? 52 : 62,
                lineHeight: 1.12,
                fontWeight: 700,
                marginTop: 26,
                letterSpacing: -1,
              }}
            >
              {title}
            </div>

            {subtitle && (
              <div
                style={{
                  display: "flex",
                  fontSize: 25,
                  lineHeight: 1.45,
                  marginTop: 22,
                  color: "#E5CFDC",
                  maxWidth: 600,
                }}
              >
                {subtitle}
              </div>
            )}
          </div>

          {/* ---- footer lockup ---- */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {logo && (
              <img
                src={logo}
                width={54}
                height={54}
                style={{ borderRadius: 999, background: PLUM_2 }}
                alt=""
              />
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 25, fontWeight: 600 }}>
                {site.name}
              </div>
              <div style={{ display: "flex", fontSize: 19, color: "#C9AEBD", marginTop: 3 }}>
                {contact.address.locality}, {contact.address.city} · {site.url.replace(/^https?:\/\/(www\.)?/, "")}
              </div>
            </div>
          </div>
        </div>

        {/* ---- photo ---- */}
        {photo && (
          <div style={{ display: "flex", width: 470, height: "100%", position: "relative" }}>
            <img
              src={photo}
              width={470}
              height={630}
              style={{ objectFit: "cover", objectPosition: "center 22%" }}
              alt=""
            />
            {/* feathered seam so the crop never looks like a hard cut */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                background: `linear-gradient(90deg, ${PLUM} 0%, rgba(51,23,42,0) 22%)`,
              }}
            />
          </div>
        )}
      </div>
    ),
    OG_SIZE,
  );
}
