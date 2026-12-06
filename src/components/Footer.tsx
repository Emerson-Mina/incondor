import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { NAV } from '@/lib/nav';
import { SERVICES } from '@/lib/services';
import { ABOUT, COMPANY } from '@/lib/site';

// Respaldo: Resolución 134 de 2013 (MinTransporte) y certificación SST de Applus+ (ver lib/site.ts).
const CREDENTIALS = ['SST certificado por Applus+', 'Habilitada por MinTransporte', `Desde ${ABOUT.founded}`, 'Villavicencio · Meta'];

const ICONS = {
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <span className="foot-ico" aria-hidden="true">
      <svg width="15" height="15" viewBox="0 0 24 24"><path d={ICONS[name]} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
}

export default function Footer() {
  const columns = [
    { t: 'Corporativo', items: NAV[0].items! },
    { t: 'Servicios', items: [...SERVICES.map((s) => ({ t: s.t, href: `/servicios/${s.slug}/` })), { t: 'Nuestra flota', href: '/flota/' }] },
    { t: 'Trámites', items: NAV[3].items! },
  ];

  return (
    <footer className="site-footer">
      <div className="container foot-cta">
        <div>
          <p className="kicker kicker-dot kicker-light">Despacho · Lun a sáb</p>
          <h2 className="foot-title">¿Tiene una carga?<br /><span className="hl">Cotícela hoy.</span></h2>
          <p className="foot-lead">Díganos el material, el origen y el destino. Un despachador le responde con precio y vehículo disponible.</p>
          <div className="row" style={{ marginTop: 28, gap: 22 }}>
            <a className="btn btn-primary" href={COMPANY.whatsapp[0].href} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp <Arrow /></a>
          </div>
        </div>
        <div className="hours-card">
          <p className="tag tag-solid">Horario de despacho</p>
          <dl className="hours">
            {COMPANY.hours.map((h) => <div key={h.days} style={{ display: 'contents' }}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}
          </dl>
        </div>
      </div>

      <div className="foot-bar">
        <ul className="container">
          {CREDENTIALS.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>

      <div className="container footer-grid">
        <div className="foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light-notag.png" srcSet="/logo-light-notag.png 1x, /logo-light-notag-hd.png 2x" alt="Incondor S.A.S" width={130} height={56} loading="lazy" />
          <p className="foot-about">{COMPANY.description}</p>
          <ul className="foot-contact">
            <li><Icon name="phone" /><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><Icon name="pin" /><span>{COMPANY.address.street} {COMPANY.address.city}, {COMPANY.address.region}</span></li>
          </ul>
        </div>
        {columns.map((c) => (
          <div key={c.t}>
            <h2 className="foot-h">{c.t}</h2>
            <ul className="foot-list">
              {c.items.map((i) => <li key={i.href}><Link href={i.href}>{i.t}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="foot-h">Conecta</h2>
          <ul className="foot-list">
            {COMPANY.whatsapp.map((w) => <li key={w.href}><a href={w.href} target="_blank" rel="noopener noreferrer">WhatsApp {w.label}</a></li>)}
            <li><a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="foot-end">
        <div className="container copy">
          <span>© {new Date().getFullYear()} {COMPANY.legalName} Todos los derechos reservados.</span>
          <nav aria-label="Contacto y legal">
            <Link href="/contacto/">Contacto</Link>
            <Link href="/politicas/">Políticas</Link>
            <Link href="/pqrs/">PQRS</Link>
          </nav>
          <span>{COMPANY.slogan}</span>
        </div>
      </div>
    </footer>
  );
}
