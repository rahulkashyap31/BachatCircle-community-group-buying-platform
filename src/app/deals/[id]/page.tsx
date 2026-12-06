import { MOCK_PRODUCTS } from '@/lib/mockData';
import { DealDetailClient } from '@/components/deals/DealDetailClient';

export function generateStaticParams() {
  return MOCK_PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function DealDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DealDetailClient productId={id} />;
}
