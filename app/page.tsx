import { fetchAllDashboardData } from "@/services/api";
import { StatsCard } from "@/components/ui/StatsCard";
import { BarChart } from "@/components/charts/BarChart";
import { PieChart } from "@/components/charts/PieChart";
import { LineChart } from "@/components/charts/LineChart";
import { Package, Utensils, ShoppingCart, FileText } from "lucide-react";
import { Product, Cart, Post } from "@/types";
import { ScatterChart } from "@/components/charts/Scatter";

export const revalidate = 60;

export default async function DashboardPage() {
  const data = await fetchAllDashboardData();

  const { products, recipes, carts, posts } = data;

  const productCategories = products.products.reduce(
    (acc: Record<string, number>, product: Product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const productChartData = {
    labels: Object.keys(productCategories),
    datasets: [
      {
        label: "Products by Category",
        data: Object.values(productCategories),
        backgroundColor: [
          "#E0FFFF",
          "#AFEEEE",
          "#7FFFD4",
          "#40E0D0",
          "#00BFFF",
          "#00FA9A",
          "#4682B4",
          "#9370DB",
        ],
        borderWidth: 0,
      },
    ],
  };

  // const cartTotalData = carts.carts.map((cart: Cart) => cart.total);
  // const cartLabels = carts.carts.map((cart: Cart) => `Cart #${cart.id}`);

  // const cartChartData = {
  //   labels: cartLabels,
  //   datasets: [
  //     {
  //       label: "Cart Totals",
  //       data: cartTotalData,
  //       backgroundColor: [
  //         "rgba(255, 99, 132, 0.5)",
  //         "rgba(54, 162, 235, 0.5)",
  //         "rgba(255, 206, 86, 0.5)",
  //         "rgba(75, 192, 192, 0.5)",
  //         "rgba(153, 102, 255, 0.5)",
  //       ],
  //       borderWidth: 1,
  //     },
  //   ],
  // };

  const cartLabels = carts.carts.map((cart: Cart) => `User ${cart.userId}`);

  const cartTotalVsDiscountedData = {
    labels: cartLabels,
    datasets: [
      {
        label: "Total",
        data: carts.carts.map((cart: Cart) => cart.total),
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 1,
      },
      {
        label: "Discounted Total",
        data: carts.carts.map((cart: Cart) => cart.discountedTotal),
        backgroundColor: "rgba(34, 197, 94, 0.7)",
        borderColor: "rgb(34, 197, 94)",
        borderWidth: 1,
      },
    ],
  };

  const postReactionsData = posts.posts.map((post: Post) => post.reactions.likes);
  const postLabels = posts.posts.map((post: Post) => `Post #${post.id}`);

  const postChartData = {
    labels: postLabels,
    datasets: [
      {
        label: "Post Likes",
        data: postReactionsData,
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        fill: true,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Products"
          value={products.total}
          icon={Package}
          description="Available in store"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Total Recipes"
          value={recipes.total}
          icon={Utensils}
          description="Curated recipes"
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="Total Carts"
          value={carts.total}
          icon={ShoppingCart}
          description="Active transactions"
          trend={{ value: 2, isPositive: false }}
        />
        <StatsCard
          title="Total Posts"
          value={posts.total}
          icon={FileText}
          description="Community content"
          trend={{ value: 8, isPositive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border-accent rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Product Categories</h3>
          <PieChart data={productChartData} />
        </div>
        <div className="border-accent h-max rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Cart Values Distribution</h3>
          {/* <PieChart data={cartChartData} /> */}
          <BarChart data={cartTotalVsDiscountedData} />
        </div>
        <div className="border-accent col-span-1 rounded-xl border bg-white p-6 shadow-sm lg:col-span-2">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Post Engagement (Likes)</h3>
          <LineChart data={postChartData} />
        </div>
      </div>
    </div>
  );
}
