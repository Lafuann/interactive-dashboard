import { Recipe } from "@/types";
import { Clock, Users, Star } from "lucide-react";
import Image from "next/image";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="group border-accent flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 w-full">
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 transition group-hover:opacity-100" />

        <div className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-gray-800 shadow-sm">
          {recipe.cuisine}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="line-clamp-1 text-lg font-bold text-gray-900" title={recipe.name}>
            {recipe.name}
          </h3>
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="ml-1 text-sm font-medium text-gray-700">{recipe.rating}</span>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-1">
          {recipe.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-700/10 ring-inset"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t pt-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="mr-1 h-4 w-4" />
            {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
          </div>
          <div className="flex items-center">
            <Users className="mr-1 h-4 w-4" />
            {recipe.servings} servings
          </div>
          <div className="font-medium text-gray-900">{recipe.difficulty}</div>
        </div>
      </div>
    </div>
  );
}
