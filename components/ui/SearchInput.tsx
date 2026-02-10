"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState } from "react";

export function SearchInput({
  placeholder,
  onSearch,
}: {
  placeholder: string;
  onSearch?: (term: string) => void;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // If onSearch is provided, we use local state control.
  // Otherwise we fall back to URL params (for backward compatibility if needed, though we are refactoring away).
  // Ideally we should fully switch, but let's keep it robust.

  const [term, setTerm] = useState(() => {
    if (onSearch) return "";
    return searchParams.get("q") || "";
  });
  const debouncedTerm = useDebounce(term, 300);

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedTerm);
      return;
    }

    // Legacy URL behavior (fallback)
    const currentQ = searchParams.get("q") || "";

    // Prevent pushing stale debounced value to URL if term has recently changed (e.g. via Reset)
    if (term !== debouncedTerm) return;

    if (debouncedTerm === currentQ) return;

    const params = new URLSearchParams(searchParams.toString());

    if (debouncedTerm) {
      params.set("q", debouncedTerm);
      params.set("page", "1");
    } else {
      params.delete("q");
      params.set("page", "1");
    }
  }, [debouncedTerm, pathname, router, searchParams, term]);

  return (
    <div className="relative flex-1 sm:max-w-xs">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
      </div>
      <input
        type="text"
        className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-gray-300 ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-blue-600 focus:ring-inset sm:text-sm sm:leading-6"
        placeholder={placeholder}
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
    </div>
  );
}
