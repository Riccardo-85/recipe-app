import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Meal } from '@/lib/api';
import { cn } from '@/lib/utils';

interface RecipeCardProps {
  meal: Meal;
  isFavorited?: boolean;
  onToggleFavorite?: (meal: Meal) => void;
}

export function RecipeCard({ meal, isFavorited = false, onToggleFavorite }: RecipeCardProps) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <Link to={`/meal/${meal.idMeal}`} className="block">
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/meal/${meal.idMeal}`}>
          <h3 className="mb-2 line-clamp-2 font-semibold leading-tight">{meal.strMeal}</h3>
        </Link>
        <div className="flex flex-wrap gap-2">
          {meal.strCategory && (
            <Badge variant="secondary" className="text-xs">
              {meal.strCategory}
            </Badge>
          )}
          {meal.strArea && (
            <Badge variant="outline" className="text-xs">
              {meal.strArea}
            </Badge>
          )}
        </div>
      </CardContent>
      {onToggleFavorite && (
        <CardFooter className="p-4 pt-0">
          <Button
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(meal);
            }}
            aria-pressed={isFavorited}
            aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={cn('mr-2 h-4 w-4', isFavorited && 'fill-red-500 text-red-500')}
            />
            {isFavorited ? 'Favorited' : 'Favorite'}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
