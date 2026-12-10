"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import EnquiryForm from "./EnquiryForm";
import Icon from "./Icon";
import { enquiryServices } from "@/lib/site";

/**
 * The enquiry pop-up. Mounted once, in app/layout.tsx, so it exists on every
 * page.
 *
 * Every booking CTA on the site is a plain link to "#book" (see `bookHref` in
 * lib/site.ts). A single document-level click listener catches those links
 * and opens this dialog instead of jumping down the page. A CTA can also
 * carry `data-package="Gold"` to preselect that package in the form.
 * Visiting a URL that ends in #book (e.g. a shared link) opens it on load.
 */
export default function EnquiryModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");
  // Bumped after a successful send, so the next open starts with a fresh form
  // instead of the thank-you screen. A form that was only half filled in and
  // closed keeps what was typed.
  const [formKey, setFormKey] = useState(0);
  const sent = useRef(false);

  const open = useCallback((tier?: string) => {
    const dlg = ref.current;
    if (!dlg) return;
    if (sent.current) {
      sent.current = false;
      setFormKey((k) => k + 1);
    }
    if (tier) {
      const match = enquiryServices.find((s) => s.startsWith(tier));
      if (match) setService(match);
    }
    if (!dlg.open) {
      dlg.showModal();
      document.documentElement.classList.add("enq-locked");
      // With a mouse, start typing straight away. Not on touch screens, where
      // focusing a field throws the keyboard over the form before it is read.
      // (React's autoFocus does not set the attribute the dialog looks for.)
      if (window.matchMedia("(pointer: fine)").matches) {
        requestAnimationFrame(() =>
          dlg.querySelector<HTMLInputElement>('input[name="name"]')?.focus(),
        );
      }
    }
  }, []);

  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        'a[href="#book"], [data-enquire]',
      );
      if (!el) return;
      e.preventDefault();
      open(el.dataset.package);
    };
    document.addEventListener("click", onClick);

    // Unlock page scroll however the dialog closes: X, Done, Escape, backdrop.
    // A native listener, so it fires for the browser's own Escape close too.
    const dlg = ref.current;
    const unlock = () => document.documentElement.classList.remove("enq-locked");
    dlg?.addEventListener("close", unlock);

    // A link to /#book opens the pop-up: on page load (a shared link), and when
    // the hash changes on a page that is already open. The hash is then
    // cleared so the same link works again next time.
    const fromHash = () => {
      if (window.location.hash !== "#book") return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      open();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", fromHash);
      dlg?.removeEventListener("close", unlock);
      // Dev Strict Mode re-runs this effect; never unlock under an open dialog.
      if (!dlg?.open) unlock();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="enq-modal"
      aria-labelledby="enq-modal-title"
      // A click on the dialog element itself (not its contents) is a click on
      // the dimmed backdrop around the panel.
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="enq-modal-panel">
        <header className="enq-modal-head">
          <div>
            <p className="eyebrow">Check availability</p>
            <h2 id="enq-modal-title">
              Book Your <em>Wedding Date</em>
            </h2>
            <p className="enq-modal-sub">
              Share a few details — we reply the same day with availability and a clear price.
            </p>
          </div>
          <button type="button" className="enq-modal-x" onClick={close} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>

        <EnquiryForm
          key={formKey}
          service={service}
          onServiceChange={setService}
          onSent={() => (sent.current = true)}
          onClose={close}
        />
      </div>
    </dialog>
  );
}
