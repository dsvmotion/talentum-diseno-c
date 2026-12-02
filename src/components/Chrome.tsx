import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { contact, nav } from "@/data/content";
import { TLink, Arrow } from "@/components/TLink";
import { Diamond, HairDiamond } from "@/components/bits";
import { useGo } from "@/lib/transition";
import { Constellation } from "@/components/Constellation";
import type { Engine } from "@/lib/constellation";

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <TLink to="/" className="wordmark" aria-label="Talentum, inicio" onClick={onClick}>
      <Diamond size={24} />
      <span>Talentum</span>
    </TLink>
  );
}

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const go = useGo();

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", open);
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <header className="site-head" data-stuck={stuck || open} data-open={open}>
      <div className="site-head__in">
        <Wordmark onClick={() => setOpen(false)} />
        <nav className="site-nav" aria-label="Principal">
          {nav.map((n) => (
            <TLink key={n.to} to={n.to} aria-current={loc.pathname === n.to ? "page" : undefined}>
              {n.label}
            </TLink>
          ))}
        </nav>
        <TLink to="/contacto" className="btn btn--nav">
          Primera conversación
        </TLink>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="sheet"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <span className="menu-btn__bars" aria-hidden="true" />
        </button>
      </div>
      <div className="sheet" id="sheet" hidden={!open}>
        <ul>
          {nav.map((n, i) => (
            <li key={n.to} style={{ "--i": i } as React.CSSProperties}>
              <TLink to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </TLink>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn btn--sheet"
          onClick={() => {
            setOpen(false);
            go("/contacto");
          }}
        >
          Reservar una primera conversación
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="container foot-grid">
        <div className="foot-cta">
          <h2 className="foot-title">Hablemos de tu equipo.</h2>
          <p className="foot-lede">Cuéntanos a qué se enfrenta tu organización y diseñamos una propuesta a medida.</p>
          <div className="actions">
            <a className="btn" href={`mailto:${contact.email}`}>
              Escribir a Juan
            </a>
            <a className="btn btn--quiet" href={contact.wa} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
        <dl className="foot-data">
          <div>
            <dt>Estudio</dt>
            <dd>
              {contact.name}
              <br />
              {contact.street}
              <br />
              {contact.place}
            </dd>
          </div>
          <div>
            <dt>Teléfono</dt>
            <dd>
              <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Correo</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
        </dl>
        <ul className="foot-links">
          {nav.map((n) => (
            <li key={n.to}>
              <TLink to={n.to}>{n.label}</TLink>
            </li>
          ))}
        </ul>
        <p className="foot-note">
          Propuesta de diseño C para Talentum. No es el sitio oficial: textos, cifras y fotografías proceden de talentum.es y son de Talentum.
        </p>
      </div>
    </footer>
  );
}

export function PageHeader({ title, lede, stage }: { title: string; lede: string; stage?: number }) {
  const engine = useRef<Engine | null>(null);
  useEffect(() => {
    if (stage !== undefined) engine.current?.setProgress(stage);
  }, [stage]);
  return (
    <section className="page-head">
      {stage !== undefined ? (
        <Constellation
          kind="head"
          engineRef={engine}
          label="Maqueta ilustrativa: un equipo representado como una red de puntos y líneas finas."
        />
      ) : (
        <HairDiamond className="page-head__diamond" />
      )}
      <div className="container page-head__in">
        <h1>{title}</h1>
        <p className="page-head__lede">{lede}</p>
      </div>
    </section>
  );
}

export function CtaLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <TLink to={to} className="link-more">
      {children}
      <Arrow />
    </TLink>
  );
}

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Saltar al contenido
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
