import { openDB, DBSchema, IDBPDatabase } from 'idb';

// Meal type from TheMealDB API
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

interface FavoritesDB extends DBSchema {
  favorites: {
    key: string;
    value: Meal;
    indexes: { 'by-category': string; 'by-area': string };
  };
}

let dbPromise: Promise<IDBPDatabase<FavoritesDB>> | null = null;

/**
 * Initialize IndexedDB database for favorites
 */
function getDB(): Promise<IDBPDatabase<FavoritesDB>> {
  if (!dbPromise) {
    dbPromise = openDB<FavoritesDB>('recipe-favorites', 1, {
      upgrade(db) {
        const store = db.createObjectStore('favorites', { keyPath: 'idMeal' });
        store.createIndex('by-category', 'strCategory');
        store.createIndex('by-area', 'strArea');
      },
    });
  }
  return dbPromise;
}

/**
 * Save a meal to favorites
 */
export async function saveFavorite(meal: Meal): Promise<void> {
  const db = await getDB();
  await db.put('favorites', meal);
}

/**
 * Remove a meal from favorites
 */
export async function removeFavorite(mealId: string): Promise<void> {
  const db = await getDB();
  await db.delete('favorites', mealId);
}

/**
 * Get a favorite meal by ID
 */
export async function getFavorite(mealId: string): Promise<Meal | undefined> {
  const db = await getDB();
  return db.get('favorites', mealId);
}

/**
 * Get all favorite meals
 */
export async function getAllFavorites(): Promise<Meal[]> {
  const db = await getDB();
  return db.getAll('favorites');
}

/**
 * Check if a meal is favorited
 */
export async function isFavorited(mealId: string): Promise<boolean> {
  const favorite = await getFavorite(mealId);
  return !!favorite;
}
