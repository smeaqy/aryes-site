'use client';

import { useEffect, useState } from 'react';
import { Logo, DiscordIcon } from './Icons';
import { NAV_LINKS, SITE } from '@/lib/site';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#inicio" className="nav-logo" aria-label="Aryes Client — início" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn btn-primary btn-sm" href="#planos">
            Comprar agora
          </a>
        </div>

        <button
          type="button"
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <nav aria-label="Navegação mobile">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-actions">
          <a className="btn btn-primary" href="#planos" onClick={() => setOpen(false)}>
            Comprar agora — R$ {SITE.price}/mês
          </a>
          <a
            className="btn btn-ghost"
            href={SITE.discord}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            <DiscordIcon /> Entrar no Discord
          </a>
        </div>
      </div>
    </header>
  );
}
