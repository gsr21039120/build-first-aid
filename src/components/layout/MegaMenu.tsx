import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CATEGORY_MENUS, CategoryMenuItem, MenuItem } from '@/lib/navigation';
import { Button } from '@/components/ui/button';
import { CategoryIcon } from './CategoryIcon';

interface CategoryDropdownProps {
  category: CategoryMenuItem;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

function CategoryDropdown({ category, isOpen, onOpenChange }: CategoryDropdownProps) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();

  const isActive = location.pathname.startsWith(category.path);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    onOpenChange(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      onOpenChange(false);
    }, 150);
  };

  // Organize children into columns (max 4 columns with ~8 items each)
  const organizeIntoColumns = (items: MenuItem[]) => {
    const columns: MenuItem[][] = [];
    const itemsPerColumn = Math.ceil(items.length / 4);
    
    for (let i = 0; i < items.length; i += itemsPerColumn) {
      columns.push(items.slice(i, i + itemsPerColumn));
    }
    
    return columns;
  };

  const columns = organizeIntoColumns(category.children);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "gap-1.5 text-sm font-medium",
          isActive
            ? "bg-primary/20 text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <CategoryIcon name={category.icon} className="w-4 h-4" colored={!isActive} />
        <span className="hidden xl:inline">{category.label}</span>
        <ChevronDown className={cn("w-3 h-3 transition-transform", isOpen && "rotate-180")} />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
          {/* Large rectangle mega menu */}
          <div className="bg-popover border border-border rounded-xl shadow-2xl p-6 min-w-[600px] max-w-[800px]">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <CategoryIcon name={category.icon} className="w-5 h-5" />
              </div>
              <div>
                <Link 
                  to={category.path}
                  className="font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {category.label}
                </Link>
                <p className="text-xs text-muted-foreground">Explore todos os mercados</p>
              </div>
            </div>

            {/* Grid layout - multiple columns */}
            <div className="grid grid-cols-4 gap-6">
              {columns.map((column, colIndex) => (
                <div key={colIndex} className="space-y-1">
                  {column.map((item) => (
                    <div key={item.id}>
                      {item.path ? (
                        <Link
                          to={item.path}
                          className={cn(
                            "block px-3 py-2 rounded-lg text-sm transition-colors",
                            "hover:bg-accent hover:text-accent-foreground",
                            "font-medium text-foreground/80"
                          )}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <div className="px-3 py-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            {item.label}
                          </span>
                        </div>
                      )}
                      
                      {/* Show first level children if any */}
                      {item.children && item.children.length > 0 && (
                        <div className="ml-3 space-y-0.5">
                          {item.children.slice(0, 5).map((child) => (
                            <Link
                              key={child.id}
                              to={child.path || '#'}
                              className="block px-2 py-1.5 rounded text-xs text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                          {item.children.length > 5 && (
                            <Link
                              to={item.path || category.path}
                              className="block px-2 py-1.5 text-xs text-primary hover:underline"
                            >
                              +{item.children.length - 5} mais...
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {category.children.length} categorias disponíveis
              </span>
              <Link 
                to={category.path}
                className="text-xs font-medium text-primary hover:underline"
              >
                Ver todos →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function MegaMenu() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  return (
    <nav className="hidden lg:flex items-center gap-1">
      {CATEGORY_MENUS.map((category) => (
        <CategoryDropdown
          key={category.id}
          category={category}
          isOpen={openCategory === category.id}
          onOpenChange={(open) => setOpenCategory(open ? category.id : null)}
        />
      ))}
    </nav>
  );
}
