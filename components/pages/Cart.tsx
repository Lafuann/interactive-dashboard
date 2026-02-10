"use client";

import Image from "next/image";
import { Pagination } from "@/components/ui/Pagination";
import { StatsCard } from "@/components/ui/StatsCard";
import { ShoppingCart, DollarSign, Percent } from "lucide-react";
import { Cart, CartProduct } from "@/types";
import { useAppDispatch } from "@/store/hooks";
import { addOrUpdateTempCartItem } from "@/store/features/cartSlice";

export default function CartsPage({
  data,
  page,
  limit,
}: {
  data: { carts: Cart[]; total: number };
  page: number;
  limit: number;
}) {
  const dispatch = useAppDispatch();

  const totalRevenue = data.carts.reduce((acc, cart) => acc + cart.discountedTotal, 0);

  const totalDiscount = data.carts.reduce(
    (acc, cart) => acc + (cart.total - cart.discountedTotal),
    0
  );

  const handleAddCartToCheckout = (cart: Cart) => {
    cart.products.forEach((product: CartProduct) => {
      dispatch(
        addOrUpdateTempCartItem({
          id: product.id,
          title: product.title,
          price: product.price,
          quantity: product.quantity,
          thumbnail: product.thumbnail,
        })
      );
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Carts & Transactions</h1>

      <div className="grid gap-6 sm:grid-cols-3">
        <StatsCard title="Total Carts" value={data.total} icon={ShoppingCart} />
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

      <div className="overflow-hidden rounded-lg border bg-white shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Cart ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Products
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {data.carts.map((cart) => (
              <tr key={cart.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">#{cart.id}</td>
                <td className="px-6 py-4 text-gray-500">User #{cart.userId}</td>

                <td className="px-6 py-4">
                  <div className="flex -space-x-2">
                    {cart.products.slice(0, 4).map((product) => (
                      <Image
                        key={product.id}
                        src={product.thumbnail}
                        alt={product.title}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full object-cover ring-2 ring-white"
                      />
                    ))}
                    {cart.products.length > 4 && (
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs ring-2 ring-white">
                        +{cart.products.length - 4}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs text-gray-400">
                    {cart.products
                      .slice(0, 2)
                      .map((p) => p.title)
                      .join(", ")}
                    {cart.products.length > 2 && "..."}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="text-gray-400 line-through">${cart.total.toFixed(2)}</div>
                  <div className="font-bold text-green-600">${cart.discountedTotal.toFixed(2)}</div>
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={() => handleAddCartToCheckout(cart)}
                    className="inline-flex items-center gap-2 rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination totalItems={data.total} itemsPerPage={limit} currentPage={page} />
    </div>
  );
}
