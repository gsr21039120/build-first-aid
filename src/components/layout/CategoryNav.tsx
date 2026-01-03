import { Link, useLocation } from 'react-router-dom';
import { CATEGORY_MENUS } from '@/lib/navigation';
import { CategoryIcon } from './CategoryIcon';
import { MegaMenu } from './MegaMenu';

export function CategoryNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <nav className="bg-secondary/50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="py-2">
          {/* Desktop: Mega menu cascata (retângulo) */}
          <MegaMenu />

          {/* Mobile/Tablet: barra horizontal simples */}
          <div className="flex lg:hidden items-center gap-1 overflow-x-auto scrollbar-thin">
            {CATEGORY_MENUS.map((category) => (
              <Link
                key={category.id}
                to={category.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  isActive(category.path)
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <CategoryIcon
                  name={category.icon}
                  className={`w-4 h-4 ${isActive(category.path) ? 'text-primary' : ''}`}
                />
                <span className="text-sm font-medium">{category.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
