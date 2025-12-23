import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Trash2, HeartOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeCardSkeleton } from '@/components/RecipeCardSkeleton';
import { getAllFavorites, removeFavorite, Meal } from '@/features/favorites/db';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

export function Favorites() {
  const [favorites, setFavorites] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    // Load favorites from IndexedDB
    getAllFavorites()
      .then((meals) => {
        setFavorites(meals);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error loading favorites:', error);
        toast.error('Failed to load favorites');
        setIsLoading(false);
      });
  }, []);

  const handleRemoveFavorite = async (meal: Meal) => {
    try {
      await removeFavorite(meal.idMeal);
      setFavorites((prev) => prev.filter((m) => m.idMeal !== meal.idMeal));
      toast.success('Removed from favorites');
      
      // Invalidate queries that might show this meal
      queryClient.invalidateQueries({ queryKey: ['favorites-check'] });
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast.error('Failed to remove favorite');
    }
  };

  const handleClearAll = async () => {
    if (!confirm('Are you sure you want to remove all favorites?')) return;

    try {
      await Promise.all(favorites.map((meal) => removeFavorite(meal.idMeal)));
      setFavorites([]);
      toast.success('All favorites removed');
      queryClient.invalidateQueries({ queryKey: ['favorites-check'] });
    } catch (error) {
      console.error('Error clearing favorites:', error);
      toast.error('Failed to clear favorites');
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto space-y-6 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Favorites</h1>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="container mx-auto p-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Favorites</h1>
        </div>
        <Card>
          <CardHeader>
            <HeartOff className="mb-4 h-12 w-12 text-muted-foreground" />
            <CardTitle>No favorites yet</CardTitle>
            <CardDescription>
              Start adding recipes to your favorites to view them here offline.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="/">Browse Recipes</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-6 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Favorites <span className="text-muted-foreground">({favorites.length})</span>
        </h1>
        {favorites.length > 0 && (
          <Button variant="destructive" onClick={handleClearAll} aria-label="Clear all favorites">
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {favorites.map((meal) => (
          <div key={meal.idMeal} className="relative">
            <RecipeCard meal={meal} isFavorited={true} onToggleFavorite={handleRemoveFavorite} />
          </div>
        ))}
      </div>
    </div>
  );
}
