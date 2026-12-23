import PortfolioPage, { metadataFor } from '@/components/PortfolioPage';

export async function generateMetadata() {
  return metadataFor('/sample');
}

export default async function Page({ searchParams }) {
  return <PortfolioPage path={'/sample'} query={await searchParams} />;
}
