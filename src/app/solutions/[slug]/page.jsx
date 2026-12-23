import PortfolioPage, { metadataFor } from '@/components/PortfolioPage';

export async function generateMetadata({ params }) {
  return metadataFor('/solutions/' + encodeURIComponent((await params).slug));
}

export default async function Page({ params }) {
  return <PortfolioPage path={'/solutions/' + encodeURIComponent((await params).slug)} />;
}
