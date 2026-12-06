import Link from 'next/link';
import Arrow from '@/components/Arrow';
import JsonLd from '@/components/JsonLd';
import QuickQuote from '@/components/QuickQuote';
import { FLEET } from '@/lib/fleet';
import { NAV } from '@/lib/nav';
import { SERVICES } from '@/lib/services';
import { COMPANY, SITE_URL } from '@/lib/site';
import './home.css';

const HERO_SLIDES = [
  { src: '/img/hero-volqueta.webp', label: 'Agregados · Volqueta doble troque', pos: '35% 40%' },
  { src: '/img/flota/carro-tanque.webp', label: 'Agua · Carro tanque', pos: '70% 50%' },
  { src: '/img/flota/cama-baja-roja.webp', label: 'Maquinaria pesada · Cama baja', pos: '60% 45%' },
  { src: '/img/flota/tractocamion-carpado.webp', label: 'Fertilizantes · Tractocamión carpado', pos: '50% 55%' },
];

// Foto que representa cada servicio en el inicio.
const SERVICE_PHOTO: Record<string, string> = {
  'materiales-agregados': '/img/hero-volqueta.webp',
  'mezcla-asfaltica': '/img/flota/tracto-camion-volco.webp',
  'transporte-de-agua': '/img/flota/carro-tanque.webp',
  'maquinaria-pesada': '/img/flota/cama-baja-motoniveladora.webp',
  fertilizantes: '/img/flota/tractocamion-morado.webp',
};

export default function Home() {
  return (
    <div className="home">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MovingCompany',
          '@id': `${SITE_URL}/#empresa`,
          name: COMPANY.name,
          legalName: COMPANY.legalName,
          slogan: COMPANY.slogan,
          description: COMPANY.description,
          url: SITE_URL,
          logo: `${SITE_URL}/logo.png`,
          telephone: COMPANY.phone,
          email: COMPANY.email,
          sameAs: [COMPANY.instagram],
          address: {
            '@type': 'PostalAddress',
            streetAddress: COMPANY.address.street,
            addressLocality: COMPANY.address.city,
            addressRegion: COMPANY.address.region,
            addressCountry: COMPANY.address.country,
          },
          areaServed: ['Villavicencio', 'Meta', 'Colombia'],
          openingHoursSpecification: [
            { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '08:00', closes: '16:00' },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '16:30' },
            { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '12:00' },
          ],
          makesOffer: FLEET.map((f) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f.name, description: f.seoDescription, url: `${SITE_URL}/flota/${f.slug}/` } })),
        }}
      />

      {/* HERO */}
      <section className="hero">
        {/* Fondo: fotos reales de la flota, una por cada carga que nombra el texto del hero. Se alternan solo con CSS. */}
        <div className="hero-media" aria-hidden="true">
          {HERO_SLIDES.map((sl, i) => (
            <figure key={sl.src} className="hero-slide" style={{ animationDelay: `${i * 6}s` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sl.src} alt="" style={{ objectPosition: sl.pos }} fetchPriority={i === 0 ? 'high' : 'low'} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            </figure>
          ))}
        </div>
        <div className="container hero-body">
          <p className="hero-kicker">Transporte de carga · Villavicencio, Meta</p>
          <div className="hero-cols">
            <h1 className="hero-title">Tu proyecto, <span className="hl">nuestro compromiso.</span></h1>
            <div className="hero-side">
              <p>Agregados, mezcla asfáltica, agua, maquinaria pesada y fertilizantes. Una sola empresa, una flota propia y un despachador que le contesta.</p>
              <div className="row" style={{ marginTop: 22 }}>
                <a className="btn btn-primary" href={COMPANY.whatsapp[0].href} target="_blank" rel="noopener noreferrer">Cotizar <Arrow /></a>
                <a className="btn btn-outline" href="/flota/">Ver la flota</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COTIZACIÓN RÁPIDA: fuera del hero para que este quepa en la primera pantalla. */}
      <section className="qq-band">
        <div className="container">
          <QuickQuote />
        </div>
      </section>

      {/* EMPRESA */}
      <section className="h-sec">
        <div className="container h-about">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="h-about-photo" src="/img/flota/tracto-volco-frente.webp" alt="Tracto camión rojo de Incondor junto a una pila de agregados" width={504} height={1120} loading="lazy" />
          <div>
            <h2>Desde 2010 moviendo la obra del Meta</h2>
            <p className="h-lead">Transportamos carga para construcción, asfalto y agro con conductores capacitados y flota propia.</p>
            <dl className="h-facts">
              <div><dt>Habilitación MinTransporte</dt><dd>Resolución 134 de 2013</dd></div>
              <div><dt>Seguridad y salud en el trabajo</dt><dd>Certificado por Applus+</dd></div>
              <div><dt>Base</dt><dd>Villavicencio, Meta</dd></div>
              <div><dt>Cobertura</dt><dd>Nacional</dd></div>
            </dl>
            <Link className="h-link" href="/nosotros/">Conozca la empresa</Link>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="h-sec h-services">
        <div className="container">
          <h2>Qué transportamos</h2>
          <p className="h-lead">Usted llama una vez y nosotros ponemos el camión correcto para su carga.</p>
          <ul className="h-svc">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}/`}>
                  <div className="h-svc-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SERVICE_PHOTO[s.slug]} alt="" loading="lazy" decoding="async" />
                  </div>
                  <h3>{s.t}</h3>
                  <p>{s.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FLOTA */}
      <section className="h-sec h-fleet">
        <div className="container h-fleet-grid">
          <div>
            <h2>Elija el vehículo para su carga</h2>
            <p className="h-lead">Medidas y capacidades de referencia. Cada vehículo tiene su ficha técnica.</p>
            <Link className="h-link" href="/flota/">Ver toda la flota</Link>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/flota-patio.webp" alt="Volquetas blancas en fila en el patio, con la cordillera al fondo" width={640} height={463} loading="lazy" />
          </div>
          <table className="h-table">
            <thead><tr><th scope="col">Vehículo</th><th scope="col">Capacidad</th><th scope="col">Ejes</th><th scope="col">Largo</th></tr></thead>
            <tbody>
              {FLEET.map((f) => (
                <tr key={f.slug}>
                  <th scope="row"><Link href={`/flota/${f.slug}/`}>{f.name}</Link></th>
                  <td>{f.capacity}</td><td>{f.axles}</td><td>{f.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ALIADOS */}
      <section className="h-sec">
        <div className="container">
          <h2>Empresas que confían en nosotros</h2>
          <ul className="h-logos">
            {COMPANY.clients.map((c) => (
              <li key={c}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COMPANY.clientLogos[c]} alt={c} loading="lazy" />
              </li>
            ))}
          </ul>
          <Link className="h-link" style={{ marginTop: 48 }} href="/aliados/">Ver aliados</Link>
        </div>
      </section>

      {/* TRÁMITES */}
      <section className="h-sec h-errands">
        <div className="container h-errands-grid">
          <div>
            <h2>Trámites en línea</h2>
            <p className="h-lead">Radique solicitudes, vincúlese como cliente o proveedor, o envíe su hoja de vida.</p>
          </div>
          <ul>
            {[...NAV[3].items!, { t: 'Políticas y certificados', href: '/politicas/', d: 'SST, seguridad vial y SIPLAFT' }].map((q) => (
              <li key={q.href}><Link href={q.href}><b>{q.t}</b><span>{q.d}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
