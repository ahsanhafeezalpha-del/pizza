import { SHOTS } from "./journey";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#top" className="footer-brand__link">
              <img src="/icon.svg" alt="" width={32} height={32} />
              <span className="footer-brand__name">Dough to Doorstep</span>
            </a>
            <p className="footer-tagline accent-hand">The Pizza Journey</p>
            <p className="footer-desc">
              A cinematic, wood-fired food documentary — classic margherita
              from raw dough to a delivered box. Warm-modern artisanal design.
            </p>
          </div>

          {/* The Journey */}
          <nav className="footer-col" aria-label="The journey">
            <h4 className="footer-heading overline">The Journey</h4>
            <ul className="footer-list">
              {SHOTS.map((shot) => (
                <li key={shot.number}>
                  <a href={`#shot-${shot.number}`}>{shot.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Navigate */}
          <nav className="footer-col" aria-label="Navigate">
            <h4 className="footer-heading overline">Navigate</h4>
            <ul className="footer-list">
              <li><a href="#top">Home</a></li>
              <li><a href="#style">Style &amp; format</a></li>
              <li><a href="#journey">Shot sequence</a></li>
              <li><a href={process.env.NEXT_PUBLIC_ORDER_URL ?? "#order"}>Order now</a></li>
            </ul>
          </nav>

          {/* Built with */}
          <div className="footer-col">
            <h4 className="footer-heading overline">Built with</h4>
            <ul className="footer-list">
              <li>
                <a href="https://nextjs.org" target="_blank" rel="noreferrer noopener">
                  Next.js
                </a>
              </li>
              <li>
                <a href="https://vercel.com" target="_blank" rel="noreferrer noopener">
                  Deploy on Vercel
                </a>
              </li>
              <li>Tailwind CSS</li>
              <li>Custom design tokens</li>
            </ul>
          </div>
        </div>

        <div className="footer-rule" />

        <div className="footer-bottom">
          <span>© {year} Dough to Doorstep. All rights reserved.</span>
          <span className="footer-credit">Next.js · Tailwind · Vercel-ready</span>
        </div>
      </div>
    </footer>
  );
}
