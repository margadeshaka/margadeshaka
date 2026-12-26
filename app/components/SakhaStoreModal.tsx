'use client';

import { useEffect, useRef, useState } from 'react';
import { SAKHA_OPEN_EVENT } from '../lib/sakha';
import SakhaStoreBadges from './SakhaStoreBadges';

/**
 * Sakha download modal, ported from the handoff (shared.jsx: SakhaStoreModal).
 * Opens on the `sakha:open` event that openSakha() dispatches when there is no
 * live store listing for the visitor's platform.
 */
export default function SakhaStoreModal() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(SAKHA_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(SAKHA_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab') return;
      // Keep Tab inside the dialog.
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href]');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = dialogRef.current?.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector('button')?.focus();
    // Keep the page behind the overlay from scrolling.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      opener?.focus();
    };
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);

  return (
    <div
      ref={dialogRef}
      className="sakha-modal-overlay"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Download Sakha"
    >
      <div className="sakha-modal glass" onClick={(e) => e.stopPropagation()}>
        <button className="sakha-modal-x" aria-label="Close" onClick={close}>
          ✕
        </button>
        <span className="sakha-modal-mark" aria-hidden="true">
          <span className="sakha-modal-orb-glow" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/sakha-orb.png"
            alt=""
            width="64"
            height="64"
            style={{ display: 'block', position: 'relative' }}
          />
        </span>
        <h3 className="sakha-modal-title">Get Sakha on your phone</h3>
        <p className="sakha-modal-sub">
          Sakha is your thoughtful companion, always in your pocket. Choose your store to download.
        </p>
        <SakhaStoreBadges />
      </div>
    </div>
  );
}
