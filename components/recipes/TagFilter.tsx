"use client";

import { cn } from "@/utils/cn";

export function TagFilter({ tags, selectedTag, onSelectTag }: { tags: string[]; selectedTag?: string; onSelectTag: (tag: string) => void }) {
  // const router = useRouter();
  // const searchParams = useSearchParams();

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
        onSelectTag("");
    } else {
        onSelectTag(tag);
    }
  };

  return (
    <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => handleTagClick("")}
        className={cn(
          "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition",
          !selectedTag
            ? "border-blue-600 bg-blue-600 text-white"
            : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
        )}
      >
        All
      </button>

      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => handleTagClick(tag)}
          className={cn(
            "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition",
            selectedTag === tag
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
