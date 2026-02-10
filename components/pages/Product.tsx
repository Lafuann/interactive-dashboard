"use client";

import Image from "next/image";
import { Pagination } from "../ui/Pagination";
import { SearchInput } from "../ui/SearchInput";
import { Product } from "@/types";
import { Star, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addOrUpdateTempCartItem } from "@/store/features/cartSlice";

export default function ProductPage({
  data,
  sortBy,
  order,
  limit,
  page,
  onSearch,
  onPageChange,
  onSortChange,
  onReset,
}: {
  data: { products: Product[]; total: number } | null;
  sortBy: string;
  order: string;
  limit: number;
  page: number;
  onSearch: (term: string) => void;
  onPageChange: (page: number) => void;
  onSortChange: (sortBy: string, order: "asc" | "desc") => void;
  onReset: () => void;
}) {
  const dispatch = useAppDispatch();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const handleReset = () => {
    onReset();
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (value === "default") {
      onSortChange("", "asc");
    } else {
      const [newSortBy, newOrder] = value.split("-");
      onSortChange(newSortBy, newOrder as "asc" | "desc");
    }
  };

  const handleQuantityChange = (id: number, val: string) => {
    const qty = parseInt(val);
    if (qty >= 1) {
      setQuantities((prev) => ({ ...prev, [id]: qty }));
    }
  };

  const handleAddToCart = (product: Product) => {
    const quantity = quantities[product.id] || 1;

    dispatch(
      addOrUpdateTempCartItem({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity,
        thumbnail: product.thumbnail,
      })
    );
  };

  const currentSort = sortBy && order ? `${sortBy}-${order}` : "default";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <SearchInput placeholder="Search products..." onSearch={onSearch} />

          <div className="flex items-center gap-2">
            <select
              value={currentSort}
              onChange={handleSortChange}
              className="rounded-md border-gray-300 py-2 pr-10 pl-3 text-base focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
              <option value="rating-asc">Rating: Low to High</option>
            </select>

            <button
              onClick={handleReset}
              className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
              >
                Product
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
              >
                Price
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
              >
                Rating
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {data?.products.map((product: Product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 shrink-0">
                      <Image
                        className="h-10 w-10 rounded-full object-cover"
                        src={product.thumbnail}
                        alt={product.title}
                        width={40}
                        height={40}
                      />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{product.title}</div>
                      <div className="text-sm text-gray-500">{product.brand}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                  <span className="inline-flex rounded-full bg-blue-100 px-2 text-xs leading-5 font-semibold text-blue-800">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                  ${product.price}
                </td>
                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                  <div className="flex items-center">
                    <span className="mr-1">{product.rating}</span>
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  </div>
                </td>
                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      className="w-16 rounded border border-gray-300 px-2 py-1 text-sm"
                      value={quantities[product.id] || 1}
                      onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                    />
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="rounded bg-blue-600 p-1.5 text-white hover:bg-blue-700"
                      title="Add to Cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        totalItems={data?.total || 0}
        itemsPerPage={limit}
        currentPage={page}
        onPageChange={onPageChange}
      />
    </div>
  );
}
