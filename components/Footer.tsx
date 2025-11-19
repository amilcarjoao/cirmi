import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <Image
            src="/images/cirmi_blanc.png"
            alt="Logo CIRMI"
            width={160} /* intrinsic resolution for sharper downscale */
            height={56}
            sizes="(min-width: 900px) 50px, (min-width: 600px) 50px, 50px" /* tell browser effective display width */
            priority={false}
            className="footer-logo"
            style={{ width: '50px', height: 'auto' }}
            quality={100}
          />
          <p className="footer-tagline">Construire l’avenir du marché congolais des assurances</p>
          <div className="footer-social">
            <a href="https://www.linkedin.com/company/cirmi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn CIRMI" className="social-link linkedin">
              {/* LinkedIn icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5c0 1.38-1.11 2.5-2.48 2.5A2.5 2.5 0 0 1 0 3.5 2.5 2.5 0 0 1 2.5 1c1.37 0 2.48 1.12 2.48 2.5ZM.5 23.5v-17h4v17h-4Zm7-11.5c0-2.21-.06-4.02-.12-5.5h3.53l.19 2.4h.08c.54-.9 1.89-2.77 4.62-2.77 2.6 0 4.58 1.73 4.58 5.46V23.5h-4v-11.1c0-1.79-.64-3.01-2.24-3.01-1.22 0-1.94.85-2.26 1.67-.12.31-.16.74-.16 1.17V23.5h-4V12Z"/></svg>
            </a>
            <a href="https://www.instagram.com/cirmi_congo/" target="_blank" rel="noopener noreferrer" aria-label="Instagram CIRMI" className="social-link instagram">
              {/* Instagram icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.18 0 3.56.01 4.81.07 1.17.06 1.96.24 2.42.4.61.24 1.04.53 1.5.99.46.46.75.89.99 1.5.16.46.34 1.25.4 2.42.06 1.25.07 1.63.07 4.81s-.01 3.56-.07 4.81c-.06 1.17-.24 1.96-.4 2.42a4.01 4.01 0 0 1-.99 1.5 4.01 4.01 0 0 1-1.5.99c-.46.16-1.25.34-2.42.4-1.25.06-1.63.07-4.81.07s-3.56-.01-4.81-.07c-1.17-.06-1.96-.24-2.42-.4a4.01 4.01 0 0 1-1.5-.99 4.01 4.01 0 0 1-.99-1.5c-.16-.46-.34-1.25-.4-2.42C2.21 15.56 2.2 15.18 2.2 12s.01-3.56.07-4.81c.06-1.17.24-1.96.4-2.42.24-.61.53-1.04.99-1.5.46-.46.89-.75 1.5-.99.46-.16 1.25-.34 2.42-.4C8.44 2.21 8.82 2.2 12 2.2Zm0 1.8c-3.11 0-3.47.01-4.69.07-.96.05-1.48.2-1.82.33-.46.18-.78.39-1.12.73-.34.34-.55.66-.73 1.12-.13.34-.28.86-.33 1.82-.06 1.22-.07 1.58-.07 4.69s.01 3.47.07 4.69c.05.96.2 1.48.33 1.82.18.46.39.78.73 1.12.34.34.66.55 1.12.73.34.13.86.28 1.82.33 1.22.06 1.58.07 4.69.07s3.47-.01 4.69-.07c.96-.05 1.48-.2 1.82-.33.46-.18.78-.39 1.12-.73.34-.34.55-.66.73-1.12.13-.34.28-.86.33-1.82.06-1.22.07-1.58.07-4.69s-.01-3.47-.07-4.69c-.05-.96-.2-1.48-.33-1.82a2.85 2.85 0 0 0-.73-1.12 2.85 2.85 0 0 0-1.12-.73c-.34-.13-.86-.28-1.82-.33-1.22-.06-1.58-.07-4.69-.07Zm0 3.3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 7.4a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8Zm5.75-8.56a1.05 1.05 0 1 1-2.1 0 1.05 1.05 0 0 1 2.1 0Z"/></svg>
            </a>
          </div>
        </div>
        <div className="footer-columns">
          <div className="footer-col">
            <h4>Coordonnées</h4>
            <address className="footer-address">
              Immeuble Galeries présidentielles, 2ème Niveau Local 89<br />
              Commune de la Gombe / Kinshasa<br />
              République démocratique du Congo
            </address>
            <p>Tél : <a href="tel:+33669642065">+33 6 69 64 20 65</a></p>
          </div>
          <div className="footer-col">
            <h4>Contacts</h4>
            <ul className="footer-list">
              <li><a href="mailto:contacts@congo-cirmi.com">contacts@congo-cirmi.com</a></li>
              <li><a href="mailto:jocelyn.kasuama@congo-cirmi.com">jocelyn.kasuama@congo-cirmi.com</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Liens</h4>
            <ul className="footer-list">
              <li><Link href="/mentions-legales">Mentions légales et politique de confidentialité</Link></li>
              <li><Link href="/cookies">Cookies</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <small>© {new Date().getFullYear()} CIRMI. Tous droits réservés.</small>
          <small>Construire un marché assurantiel compétitif et crédible.</small>
        </div>
      </div>
    </footer>
  );
}
