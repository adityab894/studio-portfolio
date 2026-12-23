import PortfolioPage, { metadataFor } from '@/components/PortfolioPage';

export async function generateMetadata() {
  return metadataFor('/owner');
}

export default async function Page() {
  return <PortfolioPage path={'/owner'} />;
}
