// API client for TheMealDB proxy endpoints

const API_BASE = '/api';

export interface Meal {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strIngredient1: string | null;
  strIngredient2: string | null;
  strIngredient3: string | null;
  strIngredient4: string | null;
  strIngredient5: string | null;
  strIngredient6: string | null;
  strIngredient7: string | null;
  strIngredient8: string | null;
  strIngredient9: string | null;
  strIngredient10: string | null;
  strIngredient11: string | null;
  strIngredient12: string | null;
  strIngredient13: string | null;
  strIngredient14: string | null;
  strIngredient15: string | null;
  strIngredient16: string | null;
  strIngredient17: string | null;
  strIngredient18: string | null;
  strIngredient19: string | null;
  strIngredient20: string | null;
  strMeasure1: string | null;
  strMeasure2: string | null;
  strMeasure3: string | null;
  strMeasure4: string | null;
  strMeasure5: string | null;
  strMeasure6: string | null;
  strMeasure7: string | null;
  strMeasure8: string | null;
  strMeasure9: string | null;
  strMeasure10: string | null;
  strMeasure11: string | null;
  strMeasure12: string | null;
  strMeasure13: string | null;
  strMeasure14: string | null;
  strMeasure15: string | null;
  strMeasure16: string | null;
  strMeasure17: string | null;
  strMeasure18: string | null;
  strMeasure19: string | null;
  strMeasure20: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;
}

export interface MealsResponse {
  meals: Meal[] | null;
}

export interface CategoriesResponse {
  categories: Array<{
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
  }>;
}

export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

/**
 * Search meals by name
 */
export async function searchMeals(query: string): Promise<Meal[]> {
  const response = await fetch(`${API_BASE}/search?s=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error('Failed to search meals');
  const data: MealsResponse = await response.json();
  return data.meals || [];
}

/**
 * Get meal by ID
 */
export async function getMealById(id: string): Promise<Meal | null> {
  const response = await fetch(`${API_BASE}/meal/${id}`);
  if (!response.ok) throw new Error('Failed to fetch meal');
  const data: MealsResponse = await response.json();
  return data.meals?.[0] || null;
}

/**
 * Get all categories
 */
export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_BASE}/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  const data: CategoriesResponse = await response.json();
  return data.categories || [];
}

/**
 * Filter meals by category
 */
export async function getMealsByCategory(category: string): Promise<Meal[]> {
  const response = await fetch(`${API_BASE}/filter?c=${encodeURIComponent(category)}`);
  if (!response.ok) throw new Error('Failed to filter meals');
  const data: MealsResponse = await response.json();
  return data.meals || [];
}

/**
 * Get random meal
 */
export async function getRandomMeal(): Promise<Meal | null> {
  const response = await fetch(`${API_BASE}/random`);
  if (!response.ok) throw new Error('Failed to fetch random meal');
  const data: MealsResponse = await response.json();
  return data.meals?.[0] || null;
}
