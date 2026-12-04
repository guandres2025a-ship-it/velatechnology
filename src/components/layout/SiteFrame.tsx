import Link from "next/link";
import Navbar from "./Navbar";
import HorizontalExperience from "./HorizontalExperience";

type SiteFrameProps = {
  children: React.ReactNode;
  horizontal?: boolean;
};

export default function SiteFrame({ children, horizontal = false }: SiteFrameProps) {
  const footer = (
    <footer className={`site-footer site-footer--universe${horizontal ? " horizontal-footer-panel" : ""}`}>
      <div className="footer-main">
        <div className="footer-brand-column">
          <Link href="/" className="brand footer-brand">
            <span className="vela-mark" aria-hidden="true"><span>V</span><i /></span>
            <span><b>VELA</b><small>TECHNOLOGIES</small></span>
          </Link>
          <p>Conectamos ideas, estrategia y tecnología para crear lo que viene.</p>
          <span className="footer-manifesto">IDEAS CONNECTED. POSSIBILITIES UNLIMITED.</span>
        </div>
        <div className="footer-nav-column">
          <span className="footer-label">EXPLORA VELA</span>
          <a href="/universo">El universo</a>
          <a href="/soluciones">Soluciones</a>
          <a href="/proyectos">Proyectos</a>
          <a href="/enfoque">Nuestro enfoque</a>
        </div>
        <div className="footer-contact-column">
          <span className="footer-label">EL SIGUIENTE PASO</span>
          <strong>¿Tienes una idea en mente?</strong>
          <a className="footer-contact-link" href="/contacto">Conversemos <span>↗</span></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VELA Technologies. Todos los derechos reservados.</span>
        <span>DISEÑADO PARA LO QUE VIENE.</span>
        <a href="#inicio">VOLVER AL INICIO ↑</a>
      </div>
    </footer>
  );

  if (horizontal) {
    return (
      <HorizontalExperience navigation={<Navbar />} footer={footer}>
        {children}
      </HorizontalExperience>
    );
  }

  return (
    <>
      <Navbar />
      {children}
      {footer}
    </>
  );
}
