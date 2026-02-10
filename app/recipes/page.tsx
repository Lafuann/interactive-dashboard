"use client";

import { fetchRecipes, fetchRecipesByTag, fetchRecipeTags } from "@/services/api";
import { RecipeCard } from "@/components/recipes/RecipeCard";
import { TagFilter } from "@/components/recipes/TagFilter";
import { useEffect, useState } from "react";
import { Recipe } from "@/types";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTag, setSelectedTag] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch tags on mount
  useEffect(() => {
    const loadTags = async () => {
      try {
        const tagList = await fetchRecipeTags();
        setTags(tagList);
      } catch (error) {
        console.error("Failed to load tags", error);
      }
    };
    loadTags();
  }, []);

  // Fetch recipes when tag changes
  useEffect(() => {
    const loadRecipes = async () => {
      setLoading(true);
      try {
        const data = selectedTag 
          ? await fetchRecipesByTag(selectedTag) 
          : await fetchRecipes(12); // Default limit
        setRecipes(data.recipes);
      } catch (error) {
        console.error("Failed to load recipes", error);
      } finally {
        setLoading(false);
      }
    };

    loadRecipes();
  }, [selectedTag]);

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">Recipes</h1>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="space-y-4 rounded-xl bg-white p-4 shadow-sm">
        <TagFilter 
          tags={tags} 
          selectedTag={selectedTag} 
          onSelectTag={setSelectedTag} 
        />

        <div className="text-sm text-gray-500">
          Showing {loading ? "..." : recipes.length} recipes
        </div>
      </div>

      {/* GRID */}
      {loading ? (
        <div className="py-12 text-center text-gray-500">Loading recipes...</div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      {!loading && recipes.length === 0 && (
        <div className="py-12 text-center text-gray-500">No recipes found.</div>
      )}
    </div>
  );
}
