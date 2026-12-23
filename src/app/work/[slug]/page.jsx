import PortfolioPage, { metadataFor } from '@/components/PortfolioPage';

export async function generateMetadata({ params }) {
  return metadataFor('/work/' + encodeURIComponent((await params).slug));
}

export default async function Page({ params }) {
  return <PortfolioPage path={'/work/' + encodeURIComponent((await params).slug)} />;
}
