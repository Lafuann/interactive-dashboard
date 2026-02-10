import { fetchCarts } from "@/services/api";
import { Pagination } from "@/components/ui/Pagination";
import { StatsCard } from "@/components/ui/StatsCard";
import { ShoppingCart, DollarSign, Percent } from "lucide-react";
import Image from "next/image";
import { Cart, CartProduct } from "@/types";

export default async function CartsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const data = await fetchCarts(limit, skip);

  // Calculate summary for the current page (or fetching all for accurate summary would be better but API limit applies)
  // For this demo, we sum the current page or display API provided totals if available.
  // API returns carts, but not aggregate totals for these specific fields across ALL carts directly without fetching all.
  // We will display totals of the *fetched* carts for demonstration or mock "Total Revenue" if we want to simulate a real dashboard.
  // However, let's just sum the current view for now or use the Dashboard's aggregate if we had it.
  
  const totalRevenue = data.carts.reduce((acc: number, cart: Cart) => acc + cart.discountedTotal, 0);
  const totalDiscount = data.carts.reduce((acc: number, cart: Cart) => acc + (cart.total - cart.discountedTotal), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Carts & Transactions</h1>

      <div className="grid gap-6 sm:grid-cols-3">
        <StatsCard
          title="Total Carts"
          value={data.total}
          icon={ShoppingCart}
        />
        <StatsCard
          title="Revenue (Page)"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          className="text-green-600"
        />
        <StatsCard
          title="Discount Given (Page)"
          value={`$${totalDiscount.toLocaleString()}`}
          icon={Percent}
          className="text-orange-600"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Cart ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  User ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Products
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Total Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Total Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Discounted Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {data.carts.map((cart: Cart) => (
                <tr key={cart.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    #{cart.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    User #{cart.userId}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="flex -space-x-2 overflow-hidden">
                      {cart.products.slice(0, 4).map((product: CartProduct) => (
                        <Image
                          key={product.id}
                          className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                          src={product.thumbnail}
                          alt={product.title}
                          width={32}
                          height={32}
                          title={product.title}
                        />
                      ))}
                      {cart.products.length > 4 && (
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 ring-2 ring-white text-xs">
                          +{cart.products.length - 4}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-gray-400">
                      {cart.products.map((p: CartProduct) => p.title).slice(0, 2).join(", ")}
                      {cart.products.length > 2 && "..."}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {cart.totalQuantity}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 line-through">
                    ${cart.total.toFixed(2)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-bold text-green-600">
                    ${cart.discountedTotal.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        totalItems={data.total}
        itemsPerPage={limit}
        currentPage={page}
      />
    </div>
  );
}
