"use client";

import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { WaMark } from "./PlatformLogos";
import { navTree } from "@/lib/pages";
import { contact, site, waLink } from "@/lib/site";

const menu = navTree();

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  /** Which pillar's submenu is expanded — mobile only; desktop uses hover. */
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setOpenSub(null);
  };

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <p className="topbar-msg">
            <b>On-location bridal makeup across Chennai</b>
            <span className="dot">•</span>
            Free trial included with Gold &amp; Platinum packages
          </p>
          <div className="topbar-links">
            <a href={`tel:${contact.phones[0].tel}`}>
              <Icon name="phone" />
              {contact.phones[0].display}
            </a>
            <a href={contact.social.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" />
              <span className="sr-only">Instagram</span>
            </a>
          </div>
        </div>
      </div>

      <header className={`hdr${stuck ? " stuck" : ""}`}>
        <div className="wrap">
          <a href="/" className="brand" aria-label={`${site.name} — home`}>
            <BrandMark />
            <span className="brand-txt">
              <span className="brand-name">Shaarmika&apos;s</span>
              <span className="brand-sub">Bridal Studio</span>
            </span>
          </a>

          <nav className={`nav${open ? " open" : ""}`} aria-label="Primary">
            {menu.map((item) => {
              const expanded = openSub === item.href;
              return (
                <div
                  key={item.href}
                  className={`nav-item${expanded ? " is-open" : ""}`}
                >
                  <span className="nav-row">
                    <a className="nav-top" href={item.href} onClick={closeAll}>
                      {item.label}
                    </a>
                    {item.children && item.children.length > 0 && (
                      <button
                        type="button"
                        className="nav-toggle"
                        aria-expanded={expanded}
                        aria-label={`${expanded ? "Hide" : "Show"} ${item.label} services`}
                        onClick={() => setOpenSub(expanded ? null : item.href)}
                      >
                        <Icon name="chevron" />
                      </button>
                    )}
                  </span>

                  {item.children && item.children.length > 0 && (
                    <div className="nav-sub">
                      <a className="nav-sub-lead" href={item.href} onClick={closeAll}>
                        <span>All {item.label}</span>
                        <Icon name="arrow" />
                      </a>
                      <ul>
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <a href={c.href} onClick={closeAll}>
                              <span className="nav-sub-t">{c.label}</span>
                              {c.desc && <span className="nav-sub-d">{c.desc}</span>}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="nav-item">
              <span className="nav-row">
                <a className="nav-top" href="/about" onClick={closeAll}>
                  About
                </a>
              </span>
            </div>

            <a
              className="btn btn--sm nav-only-cta"
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaMark mono />
              Book on WhatsApp
            </a>
          </nav>

          <div className="hdr-cta">
            <a className="hdr-call" href={`tel:${contact.phones[0].tel}`}>
              <Icon name="phone" />
              {contact.phones[0].display}
            </a>
            <a className="btn btn--sm" href={waLink} target="_blank" rel="noopener noreferrer">
              <WaMark mono />
              Check My Date
            </a>
          </div>

          <button
            className="burger"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </header>
    </>
  );
}
