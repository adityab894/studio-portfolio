import { siteName } from '@/lib/portfolio.mjs';

function Brand() {
  return <a className="studio-brand" href="/" aria-label={siteName + ' home'}>
    <span className="studio-mark" aria-hidden="true"><i/><i/><i/><i/></span>
    <span>{siteName}<span className="brand-period">.</span></span>
  </a>;
}

export default function StudioShell({ path, children }) {
  const sections = ['Work', 'Industries', 'Solutions'];
  return <>
    <a className="skip" href="#content">Skip to content</a>
    <header className="topbar"><div className="wrap nav-inner">
      <Brand/>
      <nav className="primary-nav" aria-label="Main navigation" id="primary-nav">
        {sections.map(label => {
          const href = '/' + label.toLowerCase();
          const active = path.startsWith(href) || (label === 'Industries' && path.startsWith('/for/'));
          return <a key={href} href={href} aria-current={active ? 'page' : undefined}>{label}</a>;
        })}
      </nav>
      <div className="nav-actions"><a className="nav-cta" href="/sample">Get a free sample</a>
        <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation"><i/><i/></button>
      </div>
    </div></header>
    {children}
    <footer className="studio-footer"><div className="wrap foot-inner"><Brand/>
      <div className="foot-contact"><a href="mailto:chetanpujari92@gmail.com">Email Chetan</a>
        <a href="https://www.instagram.com/_chetan_pujari/">Instagram</a>
        <a href="https://nfcportfolio-two.vercel.app/">Personal portfolio</a></div>
      <span>© Chetan Pujari</span>
    </div></footer>
    <script type="module" src="/ui/main.js"/>
  </>;
}
