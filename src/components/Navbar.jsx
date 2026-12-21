import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { nav, projects, team } from '../data/content.js';

// itens que dependem de conteúdo só aparecem quando a seção existe
const available = { projetos: projects.items.length > 0, equipe: team.members.length > 0 };
const items = nav.filter((i) => !i.needs || available[i.needs]);

export default function Navbar() {
  const [hidden, setHidden] = useState(false);

  // menu inteligente: some ao rolar para baixo, volta ao rolar para cima
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (y <= 140) setHidden(false);
      else if (y > lastY + 2) setHidden(true);
      else if (y < lastY - 2) setHidden(false);
      if (Math.abs(y - lastY) > 2) lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={hidden ? 'nav-wrap nav-hidden' : 'nav-wrap'}>
      <div className="navbar">
        <Logo />
        <nav>
          {items.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="#diagnostico" className="btn btn-primary btn-small">
            Diagnóstico grátis <span className="arr">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
