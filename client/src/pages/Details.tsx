import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, Youtube, ExternalLink, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { getMealById, Meal } from '@/lib/api';
import { saveFavorite, removeFavorite, isFavorited } from '@/features/favorites/db';
import { toast } from 'sonner';

export function Details() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isFavoritedState, setIsFavoritedState] = useState(false);

  const { data: meal, isLoading, error } = useQuery({
    queryKey: ['meal', id],
    queryFn: () => getMealById(id!),
    enabled: !!id,
  });

  // Check if meal is favorited
  useEffect(() => {
    if (meal) {
      isFavorited(meal.idMeal).then(setIsFavoritedState);
    }
  }, [meal]);

  const handleToggleFavorite = async () => {
    if (!meal) return;

    try {
      if (isFavoritedState) {
        await removeFavorite(meal.idMeal);
        setIsFavoritedState(false);
        toast.success('Removed from favorites');
      } else {
        await saveFavorite(meal);
        setIsFavoritedState(true);
        toast.success('Added to favorites');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error('Failed to update favorites');
    }
  };

  // Extract ingredients and measures
  const ingredients: Array<{ ingredient: string; measure: string }> = [];
  if (meal) {
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}` as keyof Meal] as string | null;
      const measure = meal[`strMeasure${i}` as keyof Meal] as string | null;
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: (measure || '').trim(),
        });
      }
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto space-y-6 p-4">
        <Skeleton className="h-10 w-32" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle>Recipe not found</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/')}>Go back home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-6 p-4">
      <Button variant="ghost" onClick={() => navigate(-1)} aria-label="Go back">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Image */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="h-full w-full object-cover"
            />
          </div>
          {meal.strTags && (
            <div className="flex flex-wrap gap-2">
              {meal.strTags.split(',').map((tag, i) => (
                <Badge key={i} variant="secondary">
                  {tag.trim()}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-4">
          <div>
            <h1 className="mb-2 text-3xl font-bold">{meal.strMeal}</h1>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{meal.strCategory}</Badge>
              <Badge variant="outline">{meal.strArea}</Badge>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleToggleFavorite}
              variant={isFavoritedState ? 'default' : 'outline'}
              aria-pressed={isFavoritedState}
              aria-label={isFavoritedState ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart
                className={`mr-2 h-4 w-4 ${isFavoritedState ? 'fill-current' : ''}`}
              />
              {isFavoritedState ? 'Favorited' : 'Favorite'}
            </Button>
            {meal.strYoutube && (
              <Button
                variant="outline"
                asChild
                aria-label={`Watch ${meal.strMeal} on YouTube`}
              >
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="mr-2 h-4 w-4" />
                  Watch on YouTube
                </a>
              </Button>
            )}
          </div>

          {/* Ingredients */}
          <Card>
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {ingredients.map((item, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <span>{item.ingredient}</span>
                    <span className="text-muted-foreground">{item.measure}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose prose-sm max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{
              __html: meal.strInstructions.split('\n').join('<br />'),
            }}
          />
        </CardContent>
      </Card>

      {meal.strSource && (
        <div className="flex justify-center">
          <Button variant="outline" asChild>
            <a
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View Original Recipe
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}
