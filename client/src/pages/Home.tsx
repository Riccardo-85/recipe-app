import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeCardSkeleton } from '@/components/RecipeCardSkeleton';
import { Badge } from '@/components/ui/badge';
import { searchMeals, getCategories, getMealsByCategory, Category } from '@/lib/api';
import { saveFavorite, removeFavorite, isFavorited } from '@/features/favorites/db';
import { Meal } from '@/lib/api';
import { toast } from 'sonner';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [favoritedMeals, setFavoritedMeals] = useState<Set<string>>(new Set());

  // Search query
  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ['search', searchQuery],
    queryFn: () => searchMeals(searchQuery),
    enabled: searchQuery.length > 0 && !selectedCategory,
  });

  // Categories query
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 60 * 60 * 1000, // 1 hour
  });

  // Category filter query
  const { data: categoryMeals, isLoading: isCategoryLoading } = useQuery({
    queryKey: ['category', selectedCategory],
    queryFn: () => getMealsByCategory(selectedCategory!),
    enabled: !!selectedCategory,
  });

  // Check if meals are favorited (on mount and when meals change)
  useEffect(() => {
    const mealsToCheck = searchResults || categoryMeals || [];
    if (mealsToCheck.length > 0) {
      Promise.all(mealsToCheck.map((meal) => isFavorited(meal.idMeal))).then((statuses) => {
        const favorited = new Set<string>();
        mealsToCheck.forEach((meal, index) => {
          if (statuses[index]) {
            favorited.add(meal.idMeal);
          }
        });
        setFavoritedMeals(favorited);
      });
    }
  }, [searchResults, categoryMeals]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSelectedCategory(null);
    }
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category === selectedCategory ? null : category);
    setSearchQuery('');
  };

  const handleToggleFavorite = async (meal: Meal) => {
    const isCurrentlyFavorited = favoritedMeals.has(meal.idMeal);

    try {
      if (isCurrentlyFavorited) {
        await removeFavorite(meal.idMeal);
        setFavoritedMeals((prev) => {
          const next = new Set(prev);
          next.delete(meal.idMeal);
          return next;
        });
        toast.success('Removed from favorites');
      } else {
        await saveFavorite(meal);
        setFavoritedMeals((prev) => new Set(prev).add(meal.idMeal));
        toast.success('Added to favorites');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error('Failed to update favorites');
    }
  };

  const displayedMeals = searchQuery ? searchResults : categoryMeals;
  const isLoading = isSearching || isCategoryLoading;

  return (
    <div className="container mx-auto space-y-6 p-4">
      {/* Search Section */}
      <section aria-label="Search recipes">
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                aria-label="Search recipes"
              />
            </div>
            <Button type="submit">Search</Button>
          </div>
        </form>
      </section>

      {/* Categories Section */}
      {categories && (
        <section aria-label="Recipe categories">
          <h2 className="mb-4 text-lg font-semibold">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category: Category) => (
              <Badge
                key={category.idCategory}
                variant={selectedCategory === category.strCategory ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => handleCategoryClick(category.strCategory)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCategoryClick(category.strCategory);
                  }
                }}
                aria-pressed={selectedCategory === category.strCategory}
              >
                {category.strCategory}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {/* Results Section */}
      <section aria-label="Recipe results">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))}
          </div>
        ) : displayedMeals && displayedMeals.length > 0 ? (
          <>
            <h2 className="mb-4 text-lg font-semibold">
              {searchQuery ? `Search results for "${searchQuery}"` : 'Recipes'}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayedMeals.map((meal) => (
                <RecipeCard
                  key={meal.idMeal}
                  meal={meal}
                  isFavorited={favoritedMeals.has(meal.idMeal)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </>
        ) : searchQuery ? (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No recipes found for "{searchQuery}"</p>
          </div>
        ) : !selectedCategory ? (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">Select a category or search for recipes</p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
