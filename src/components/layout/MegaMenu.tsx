import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CATEGORY_MENUS, CategoryMenuItem, MenuItem } from '@/lib/navigation';
import { Button } from '@/components/ui/button';

interface SubMenuPanelProps {
  items: MenuItem[];
  onHover: (item: MenuItem | null) => void;
  activeId: string | null;
  level: number;
}

function SubMenuPanel({ items, onHover, activeId, level }: SubMenuPanelProps) {
  return (
    <div 
      className={cn(
        "absolute top-0 bg-popover border border-border rounded-lg shadow-xl py-2 min-w-[200px] z-50",
        level === 1 ? "left-full ml-1" : "left-full ml-1"
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          onMouseEnter={() => onHover(item)}
          onMouseLeave={() => onHover(null)}
          className="relative"
        >
          {item.path ? (
            <Link
              to={item.path}
              className={cn(
                "flex items-center justify-between px-4 py-2 text-sm transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                activeId === item.id && "bg-accent/50"
              )}
            >
              <span>{item.label}</span>
              {item.children && item.children.length > 0 && (
                <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
              )}
            </Link>
          ) : (
            <div
              className={cn(
                "flex items-center justify-between px-4 py-2 text-sm cursor-default transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                activeId === item.id && "bg-accent/50"
              )}
            >
              <span>{item.label}</span>
              {item.children && item.children.length > 0 && (
                <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

interface CategoryDropdownProps {
  category: CategoryMenuItem;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

function CategoryDropdown({ category, isOpen, onOpenChange }: CategoryDropdownProps) {
  const [hoveredItems, setHoveredItems] = useState<(MenuItem | null)[]>([null, null, null, null]);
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
      setHoveredItems([null, null, null, null]);
    }, 150);
  };

  const handleItemHover = (level: number, item: MenuItem | null) => {
    setHoveredItems((prev) => {
      const updated = [...prev];
      updated[level] = item;
      // Clear deeper levels
      for (let i = level + 1; i < updated.length; i++) {
        updated[i] = null;
      }
      return updated;
    });
  };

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
          "gap-1 text-sm font-medium",
          isActive
            ? "bg-primary/20 text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <span>{category.icon}</span>
        <span className="hidden xl:inline">{category.label}</span>
        <ChevronDown className={cn("w-3 h-3 transition-transform", isOpen && "rotate-180")} />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 pt-2 z-50">
          <div className="bg-popover border border-border rounded-lg shadow-xl py-2 min-w-[220px]">
            {category.children.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => handleItemHover(0, item)}
              >
                {item.path ? (
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center justify-between px-4 py-2.5 text-sm transition-colors",
                      "hover:bg-accent hover:text-accent-foreground",
                      hoveredItems[0]?.id === item.id && "bg-accent/50"
                    )}
                  >
                    <span className="font-medium">{item.label}</span>
                    {item.children && item.children.length > 0 && (
                      <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                    )}
                  </Link>
                ) : (
                  <div
                    className={cn(
                      "flex items-center justify-between px-4 py-2.5 text-sm cursor-default transition-colors",
                      "hover:bg-accent hover:text-accent-foreground",
                      hoveredItems[0]?.id === item.id && "bg-accent/50"
                    )}
                  >
                    <span className="font-medium">{item.label}</span>
                    {item.children && item.children.length > 0 && (
                      <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                    )}
                  </div>
                )}

                {/* Level 1 Submenu */}
                {hoveredItems[0]?.id === item.id && item.children && item.children.length > 0 && (
                  <div className="absolute top-0 left-full ml-1 bg-popover border border-border rounded-lg shadow-xl py-2 min-w-[200px] z-50">
                    {item.children.map((subItem) => (
                      <div
                        key={subItem.id}
                        className="relative"
                        onMouseEnter={() => handleItemHover(1, subItem)}
                      >
                        {subItem.path ? (
                          <Link
                            to={subItem.path}
                            className={cn(
                              "flex items-center justify-between px-4 py-2 text-sm transition-colors",
                              "hover:bg-accent hover:text-accent-foreground",
                              hoveredItems[1]?.id === subItem.id && "bg-accent/50"
                            )}
                          >
                            <span>{subItem.label}</span>
                            {subItem.children && subItem.children.length > 0 && (
                              <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                            )}
                          </Link>
                        ) : (
                          <div
                            className={cn(
                              "flex items-center justify-between px-4 py-2 text-sm cursor-default transition-colors",
                              "hover:bg-accent hover:text-accent-foreground",
                              hoveredItems[1]?.id === subItem.id && "bg-accent/50"
                            )}
                          >
                            <span>{subItem.label}</span>
                            {subItem.children && subItem.children.length > 0 && (
                              <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                            )}
                          </div>
                        )}

                        {/* Level 2 Submenu */}
                        {hoveredItems[1]?.id === subItem.id && subItem.children && subItem.children.length > 0 && (
                          <div className="absolute top-0 left-full ml-1 bg-popover border border-border rounded-lg shadow-xl py-2 min-w-[200px] z-50">
                            {subItem.children.map((subSubItem) => (
                              <div
                                key={subSubItem.id}
                                className="relative"
                                onMouseEnter={() => handleItemHover(2, subSubItem)}
                              >
                                {subSubItem.path ? (
                                  <Link
                                    to={subSubItem.path}
                                    className={cn(
                                      "flex items-center justify-between px-4 py-2 text-sm transition-colors",
                                      "hover:bg-accent hover:text-accent-foreground",
                                      hoveredItems[2]?.id === subSubItem.id && "bg-accent/50"
                                    )}
                                  >
                                    <span>{subSubItem.label}</span>
                                    {subSubItem.children && subSubItem.children.length > 0 && (
                                      <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                                    )}
                                  </Link>
                                ) : (
                                  <div
                                    className={cn(
                                      "flex items-center justify-between px-4 py-2 text-sm cursor-default transition-colors",
                                      "hover:bg-accent hover:text-accent-foreground",
                                      hoveredItems[2]?.id === subSubItem.id && "bg-accent/50"
                                    )}
                                  >
                                    <span>{subSubItem.label}</span>
                                    {subSubItem.children && subSubItem.children.length > 0 && (
                                      <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                                    )}
                                  </div>
                                )}

                                {/* Level 3 Submenu */}
                                {hoveredItems[2]?.id === subSubItem.id && subSubItem.children && subSubItem.children.length > 0 && (
                                  <div className="absolute top-0 left-full ml-1 bg-popover border border-border rounded-lg shadow-xl py-2 min-w-[200px] z-50">
                                    {subSubItem.children.map((deepItem) => (
                                      <Link
                                        key={deepItem.id}
                                        to={deepItem.path || '#'}
                                        className="flex items-center px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                                      >
                                        {deepItem.label}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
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
