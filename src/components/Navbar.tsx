'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const navClass = [styles.navbar, scrolled ? styles.scrolled : ''].join(' ');

  return (
    <nav className={navClass}>
      <Link href="/" className={styles.navbar__logo}>
        La <span>Brasa</span>
      </Link>

      <ul className={`${styles.navbar__links} ${open ? styles.open : ''}`}>
        {[
          { href: '/', label: 'Inicio' },
          { href: '/menu', label: 'Menú' },
          { href: '/nosotros', label: 'Nosotros' },
          { href: '/reservas', label: 'Reservas', cta: true },
        ].map(({ href, label, cta }) => (
          <li key={href}>
            <Link
              href={href}
              className={[
                pathname === href ? styles.active : '',
                cta ? styles.navbar__cta : '',
              ].join(' ')}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        className={styles.navbar__hamburger}
        onClick={() => setOpen((o) => !o)}
        aria-label="Menú"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}