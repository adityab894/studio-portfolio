import StudioShell from '@/components/StudioShell';

export default function NotFound() {
  return <StudioShell path=""><main id="content"><section className="wrap listing">
    <h1>Page not found.</h1><p className="intro">Explore the project collection to find what you need.</p>
    <a className="btn-studio primary" href="/work">Browse work</a>
  </section></main></StudioShell>;
}
