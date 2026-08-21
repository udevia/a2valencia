'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/partner-a2', label: 'Partner a2' },
  { href: '/servicios-web', label: 'Servicios Web' },
  { href: '/soluciones-propias', label: 'Soluciones Propias' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-header">
      <div className="page-container flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-a2red to-a2red-dark text-xs font-black text-white shadow-lg shadow-a2red/30">
            a2
          </div>
          <span className="text-xl font-black tracking-tight">
            <span className="text-white">a2</span>
            <span className="text-a2red">Valencia</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white/8 text-white'
                    : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/partner-a2" className="btn-primary ml-3 !py-2 !px-5 !text-sm">
            <ShoppingBag className="h-4 w-4" />
            Catálogo a2
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/5 px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-muted hover:bg-white/5 hover:text-white"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/partner-a2"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2 !text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              Ver Catálogo a2
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
