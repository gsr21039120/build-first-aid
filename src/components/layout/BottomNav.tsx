import { Link, useLocation } from 'react-router-dom';
import { CATEGORY_MENUS } from '@/lib/navigation';
import { CategoryIcon } from './CategoryIcon';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export function BottomNav() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto">
        <ScrollArea className="w-full">
          <div className="flex items-center justify-center gap-1 px-4 py-2">
            {CATEGORY_MENUS.map((category) => (
              <Link
                key={category.id}
                to={category.path}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all min-w-[80px] ${
                  isActive(category.path)
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <CategoryIcon 
                  name={category.icon} 
                  className={`w-5 h-5 ${isActive(category.path) ? 'text-primary' : ''}`} 
                />
                <span className="text-xs font-medium whitespace-nowrap">{category.label}</span>
              </Link>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="h-1" />
        </ScrollArea>
      </div>
    </nav>
  );
}
