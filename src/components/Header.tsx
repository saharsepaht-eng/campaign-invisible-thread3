import { useState } from 'react';

const links = [
  { href: '#home', label: 'خانه' },
  { href: '#story', label: 'داستان مریم' },
  { href: '#learning', label: 'مسیر یادگیری' },
  { href: '#station-4', label: 'آمار' },
  { href: '#challenge', label: 'چالش پایانی' },
  { href: '#references', label: 'منابع' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="رشته نامرئی مراقبت، صفحه اصلی">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-copy"><strong>رشته نامرئی مراقبت</strong><small>یک تجربه یادگیری تعاملی</small></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'بستن فهرست' : 'باز کردن فهرست'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="ناوبری اصلی">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="nav-cta" href="#story" onClick={closeMenu}>شروع تجربه <span aria-hidden="true">←</span></a>
        </nav>
      </div>
    </header>
  );
}
