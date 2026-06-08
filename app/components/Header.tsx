import Link from 'next/link';

interface HeaderProps {
  title: string;
  showSearch?: boolean;
  showBack?: boolean;
  backHref?: string;
}

export default function Header({
  title,
  showSearch = true,
  showBack = false,
  backHref = "/recetario"
}: HeaderProps) {
  return (
    <header className="header" id="page-header">
      {showBack ? (
        <Link href={backHref} className="header__back" id="btn-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </Link>
      ) : (
        <div className="header__spacer"></div>
      )}
      
      <h1 className="header__title">{title}</h1>
      
      {showSearch ? (
        <Link href="/busqueda" className="header__search" id="btn-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </Link>
      ) : (
        <div className="header__spacer"></div>
      )}
    </header>
  );
}
