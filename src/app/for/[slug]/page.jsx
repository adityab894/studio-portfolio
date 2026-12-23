import PortfolioPage, { metadataFor } from '@/components/PortfolioPage';

export async function generateMetadata({ params }) {
  return metadataFor('/for/' + encodeURIComponent((await params).slug));
}

export default async function Page({ params }) {
  return <PortfolioPage path={'/for/' + encodeURIComponent((await params).slug)} />;
}
