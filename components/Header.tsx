import Logo from './Logo';
import { Arrow } from './ui';
import { nav } from '@/lib/content';

export default function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <Logo />
        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-line btn-sm">Feasibility call <Arrow /></a>
      </div>
    </header>
  );
}
