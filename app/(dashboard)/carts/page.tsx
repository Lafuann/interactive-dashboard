import { fetchCarts } from "@/services/api";
import CartsPage from "@/components/pages/Cart";

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const data = await fetchCarts(limit, skip);

  return <CartsPage data={data} page={page} limit={limit} />;
}
