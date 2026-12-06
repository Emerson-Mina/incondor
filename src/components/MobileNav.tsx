'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { NavGroup } from '@/lib/nav';

// Menú móvil: panel lateral derecho (<dialog> modal), con todos los enlaces agrupados a la vista.
export default function MobileNav({ groups }: { groups: NavGroup[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    ref.current?.showModal();
    setOpen(true);
  };
  // Espera la animación de salida antes de cerrar: no todos los navegadores animan la salida del top layer.
  const close = async () => {
    const d = ref.current;
    if (!d?.open || d.dataset.closing !== undefined) return;
    d.dataset.closing = '';
    await Promise.allSettled(d.getAnimations({ subtree: true }).map((a) => a.finished));
    d.close();
  };

  return (
    <>
      <button type="button" className="mnav-btn" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={open} aria-controls="menu-movil" onClick={show}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </button>
      <dialog
        id="menu-movil"
        ref={ref}
        className="mnav-panel"
        aria-label="Menú de navegación"
        onClick={(e) => e.target === e.currentTarget && close()}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClose={(e) => { delete e.currentTarget.dataset.closing; setOpen(false); }}
      >
        <div className="mnav-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light-notag.png" alt="Incondor S.A.S" width={107} height={46} loading="lazy" />
          <button type="button" className="mnav-close" aria-label="Cerrar menú" onClick={close}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </button>
        </div>
        <nav aria-label="Menú móvil" className="mnav-body">
          {groups.map((g) => (
            <div key={g.t} className="mnav-group">
              <p>{g.t}</p>
              <ul>
                {g.items?.map((i) => <li key={i.href + i.t}><Link href={i.href} onClick={close}>{i.t}</Link></li>)}
              </ul>
            </div>
          ))}
          <Link href="/contacto/" className="mnav-contact" onClick={close}>Contáctenos</Link>
        </nav>
      </dialog>
    </>
  );
}
