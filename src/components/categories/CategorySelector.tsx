import { Music, Trophy, Film, Gamepad2, BookOpen } from 'lucide-react';
import { AssetCategory, CATEGORY_CONFIG } from '@/lib/types';
import { cn } from '@/lib/utils';

const iconMap = {
  Music,
  Trophy,
  Film,
  Gamepad2,
  BookOpen,
};

const colorMap: Record<AssetCategory, string> = {
  music: 'category-pill-music',
  sports: 'category-pill-sports',
  cinema: 'category-pill-cinema',
  games: 'category-pill-games',
  literature: 'category-pill-literature',
};

const bgColorMap: Record<AssetCategory, string> = {
  music: 'bg-gradient-music',
  sports: 'bg-gradient-sports',
  cinema: 'bg-gradient-cinema',
  games: 'bg-gradient-games',
  literature: 'bg-gradient-literature',
};

interface CategorySelectorProps {
  selected: AssetCategory | null;
  onChange: (category: AssetCategory | null) => void;
  showAll?: boolean;
}

export function CategorySelector({ selected, onChange, showAll = true }: CategorySelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {showAll && (
        <button
          onClick={() => onChange(null)}
          className={cn(
            'category-pill transition-all',
            selected === null
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-muted-foreground hover:text-foreground'
          )}
        >
          Todos
        </button>
      )}
      
      {CATEGORY_CONFIG.map((category) => {
        const Icon = iconMap[category.icon as keyof typeof iconMap];
        const isSelected = selected === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onChange(category.id)}
            className={cn(
              'category-pill transition-all',
              isSelected
                ? `${bgColorMap[category.id]} text-primary-foreground`
                : colorMap[category.id]
            )}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {category.name}
          </button>
        );
      })}
    </div>
  );
}

interface SubcategorySelectorProps {
  category: AssetCategory;
  selected: string | null;
  onChange: (subcategory: string | null) => void;
}

export function SubcategorySelector({ category, selected, onChange }: SubcategorySelectorProps) {
  const config = CATEGORY_CONFIG.find((c) => c.id === category);
  
  if (!config) return null;
  
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={cn(
          'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
          selected === null
            ? 'bg-secondary text-foreground'
            : 'text-muted-foreground hover:text-foreground'
        )}
      >
        Todos
      </button>
      
      {config.subcategories.map((sub) => (
        <button
          key={sub.id}
          onClick={() => onChange(sub.id)}
          className={cn(
            'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
            selected === sub.id
              ? 'bg-secondary text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {sub.name}
        </button>
      ))}
    </div>
  );
}
