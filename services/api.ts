import axios from 'axios';
import {
  ProductResponse,
  RecipeResponse,
  CartResponse,
  PostResponse,
  Product
} from '../types';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchProducts = async (
  limit = 10,
  skip = 0,
  sortBy?: string,
  order?: "asc" | "desc"
) => {
  let url = `/products?limit=${ limit }&skip=${ skip }`;
  if (sortBy && order) {
    url += `&sortBy=${ sortBy }&order=${ order }`;
  }
  const response = await api.get<ProductResponse>(url);
  return response.data;
};

export const searchProducts = async (
  query: string,
  limit = 10,
  skip = 0,
  sortBy?: string,
  order?: "asc" | "desc"
) => {
  let url = `/products/search?q=${ query }&limit=${ limit }&skip=${ skip }`;
  if (sortBy && order) {
    // Note: DummyJSON search endpoint might not support sorting, but we send it just in case 
    // or if they implement it later. If not supported, it will just be ignored by the API.
    // Some mock APIs support &sortBy=title&order=asc even on search.
    url += `&sortBy=${ sortBy }&order=${ order }`;
  }
  const response = await api.get<ProductResponse>(url);
  return response.data;
};

export const fetchRecipes = async (limit = 10, skip = 0) => {
  const response = await api.get<RecipeResponse>(`/recipes?limit=${ limit }&skip=${ skip }`);
  return response.data;
};

export const fetchRecipeTags = async () => {
  const response = await api.get<string[]>("/recipes/tags");
  return response.data;
};

export const fetchRecipesByTag = async (tag: string) => {
  const response = await api.get<RecipeResponse>(`/recipes/tag/${ tag }`);
  return response.data;
};

export const fetchCarts = async (limit = 10, skip = 0) => {
  const response = await api.get<CartResponse>(`/carts?limit=${ limit }&skip=${ skip }`);
  return response.data;
};

export const fetchPosts = async (limit = 10, skip = 0) => {
  const response = await api.get<PostResponse>(`/posts?limit=${ limit }&skip=${ skip }`);
  return response.data;
};

export const fetchAllDashboardData = async () => {
  const [products, recipes, carts, posts] = await Promise.all([
    fetchProducts(100),
    fetchRecipes(25),
    fetchCarts(25),
    fetchPosts(50),
  ]);

  return {
    products,
    recipes,
    carts,
    posts,
  };
};

export const fetchAllProducts = async () => {
  // Fetch a larger set for charts/analytics if needed, generic 100
  const response = await api.get<ProductResponse>('/products?limit=100');
  return response.data;
}
