import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

const ENLACES = [
  { to: '/', etiqueta: 'Inicio', id: 'inicio', end: true },
  { to: '/usuarios', etiqueta: 'Usuarios', id: 'usuarios' },
  { to: '/catalogo', etiqueta: 'Catálogo', id: 'catalogo' },
];

const claseEnlace = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-700 text-white' : 'text-stone-700 hover:bg-brand-50'
  }`;

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
      >
        <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
          <Logo />
          <span className="font-serif text-lg font-bold text-brand-800">Lecturas para Todos</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {ENLACES.map((e) => (
            <li key={e.id}>
              <NavLink to={e.to} end={e.end} className={claseEnlace} data-testid={`nav-${e.id}`}>
                {e.etiqueta}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 text-stone-700 hover:bg-brand-50 md:hidden"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          data-testid="menu-toggle"
          onClick={() => setAbierto((v) => !v)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {abierto ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {abierto && (
        <ul id="menu-movil" className="space-y-1 border-t border-stone-200 px-4 py-3 md:hidden">
          {ENLACES.map((e) => (
            <li key={e.id}>
              <NavLink
                to={e.to}
                end={e.end}
                className={(s) => `block ${claseEnlace(s)}`}
                data-testid={`nav-movil-${e.id}`}
                onClick={() => setAbierto(false)}
              >
                {e.etiqueta}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
