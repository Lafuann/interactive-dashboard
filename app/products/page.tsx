"use client";

import { fetchProducts, searchProducts } from "@/services/api";
import { Product } from "@/types";
import { useEffect, useState, Suspense } from "react";
import ProductsPage from "@/components/pages/Product";

function ProductsContent() {
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  const limit = 10;
  const skip = (page - 1) * limit;
  const [data, setData] = useState<{ products: Product[]; total: number } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (keyword) {
        const result = await searchProducts(keyword, limit, skip, sortBy, order);
        setData(result);
      } else {
        const result = await fetchProducts(limit, skip, sortBy, order);
        setData(result);
      }
    };

    fetchData();
  }, [keyword, page, sortBy, order, skip]);

  return (
    <ProductsPage
      data={data}
      sortBy={sortBy}
      order={order}
      limit={limit}
      page={page}
      onSearch={setKeyword}
      onPageChange={setPage}
      onSortChange={(sort, ord) => {
        setSortBy(sort);
        setOrder(ord);
        setPage(1); // Reset to page 1 on sort change
      }}
      onReset={() => {
        setKeyword("");
        setPage(1);
        setSortBy("");
        setOrder("asc");
      }}
    />
  );
}

export default function ProductsPageComponent() {
  return (
    <Suspense fallback={<div className="p-6">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
