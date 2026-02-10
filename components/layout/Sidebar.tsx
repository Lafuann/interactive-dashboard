"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Utensils,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/utils/cn";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Products", href: "/products", icon: Package },
  { name: "Recipes", href: "/recipes", icon: Utensils },
  { name: "Carts", href: "/carts", icon: ShoppingCart },
];

export function Sidebar({
  isMobileOpen,
  isCollapsed,
  toggleSidebar,
  toggleCollapse,
}: {
  isMobileOpen: boolean;
  isCollapsed: boolean;
  toggleSidebar: () => void;
  toggleCollapse: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={cn(
          "bg-primary fixed inset-y-0 left-0 z-30 flex h-full flex-col text-slate-900 transition-all duration-300 lg:static",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          "w-64",
          isCollapsed ? "lg:w-20" : "lg:w-64"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white px-4">
          <h1
            className={cn(
              "text-accent overflow-hidden text-xl font-bold transition-all duration-300",
              isCollapsed ? "lg:w-0 lg:opacity-0" : "lg:w-auto lg:opacity-100"
            )}
          >
            AdminPanel
          </h1>
          {/* Mobile Close Button */}
          <button onClick={toggleSidebar} className="block text-white lg:hidden">
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Desktop Collapse Button */}
          <button
            onClick={toggleCollapse}
            className={cn(
              "text-accent hidden hover:text-white lg:block",
              isCollapsed ? "mx-auto" : ""
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-2 py-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-accent text-black"
                    : "text-white hover:bg-slate-800/70 hover:text-white",
                  isCollapsed ? "lg:justify-center" : ""
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 shrink-0 text-white transition-all duration-300",
                    isActive ? "text-black" : "text-accent group-hover:text-white",
                    "mr-3",
                    isCollapsed ? "lg:mr-0" : ""
                  )}
                />
                <span
                  className={cn(
                    "truncate transition-all duration-300",
                    isCollapsed ? "lg:w-0 lg:opacity-0" : "lg:w-auto lg:opacity-100"
                  )}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
