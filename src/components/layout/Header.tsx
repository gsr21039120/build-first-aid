import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { 
  Search, Menu, X, Power, 
  TrendingUp, GraduationCap, Users, ShoppingBag, PiggyBank,
  Home
} from 'lucide-react';
import { FFTokenBadge } from '@/components/ff/FFTokenBadge';
import { MAIN_NAV, CATEGORY_MENUS } from '@/lib/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CategoryIcon } from './CategoryIcon';

interface HeaderProps {
  maintenanceMode: boolean;
  onToggleMaintenance: () => void;
}

const mainNavIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  GraduationCap,
  Users,
  ShoppingBag,
  PiggyBank,
  Home,
};

const iconColors: Record<string, string> = {
  TrendingUp: 'text-cyan-400',
  GraduationCap: 'text-amber-400',
  Users: 'text-violet-400',
  ShoppingBag: 'text-rose-400',
  PiggyBank: 'text-lime-400',
  Home: 'text-emerald-400',
};

export function Header({ maintenanceMode, onToggleMaintenance }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 flex-shrink-0">
            <span className="text-2xl font-black text-card-foreground">Fan</span>
            <span className="text-2xl font-black text-primary">Fuel</span>
            <span className="ml-2 bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">BETA</span>
          </Link>

          {/* Center: Main Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center mx-4">
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                isActive('/')
                  ? 'bg-primary/20 text-primary'
                  : 'text-card-foreground/70 hover:text-card-foreground hover:bg-secondary'
              }`}
            >
              <Home className={`w-4 h-4 ${isActive('/') ? 'text-primary' : 'text-emerald-400'}`} />
              Home
            </Link>
            {MAIN_NAV.map((item) => {
              const IconComponent = mainNavIcons[item.icon];
              const colorClass = iconColors[item.icon] || 'text-primary';
              
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isActive(item.path)
                      ? 'bg-primary/20 text-primary'
                      : 'text-card-foreground/70 hover:text-card-foreground hover:bg-secondary'
                  }`}
                >
                  {IconComponent && (
                    <IconComponent className={`w-4 h-4 ${isActive(item.path) ? 'text-primary' : colorClass}`} />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Side: Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="hidden xl:flex items-center bg-secondary rounded-lg px-3 py-2 border border-border/50">
              <Search className="w-4 h-4 text-muted-foreground mr-2" />
              <Input
                type="text"
                placeholder="Buscar ativos..."
                className="bg-transparent border-0 text-card-foreground text-sm w-32 h-auto p-0 focus-visible:ring-0 placeholder:text-muted-foreground"
              />
            </div>

            {/* Maintenance Toggle */}
            <Button
              onClick={onToggleMaintenance}
              variant={maintenanceMode ? "destructive" : "ghost"}
              size="sm"
              className="gap-1 hidden sm:flex h-8 px-2"
            >
              <Power className="w-4 h-4" />
            </Button>

            {/* User Actions */}
            {user ? (
              <>
                <FFTokenBadge amount={profile?.balance ?? 10000} size="sm" />
                <Button onClick={() => signOut()} variant="ghost" size="sm" className="h-8 px-3 text-card-foreground">
                  Sair
                </Button>
              </>
            ) : (
              <Button onClick={() => navigate('/auth')} className="font-bold h-8 px-4" size="sm">
                Entrar
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-card-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pt-4 pb-2 animate-slide-up space-y-2">
            {/* Main Nav Mobile */}
            <div className="flex flex-wrap gap-1 pb-3 border-b border-border/50">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive('/')
                    ? 'bg-primary/20 text-primary'
                    : 'text-card-foreground/70 hover:text-card-foreground hover:bg-secondary'
                }`}
              >
                <Home className={`w-4 h-4 ${isActive('/') ? 'text-primary' : 'text-emerald-400'}`} />
                Home
              </Link>
              {MAIN_NAV.map((item) => {
                const IconComponent = mainNavIcons[item.icon];
                const colorClass = iconColors[item.icon] || 'text-primary';
                
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                      isActive(item.path)
                        ? 'bg-primary/20 text-primary'
                        : 'text-card-foreground/70 hover:text-card-foreground hover:bg-secondary'
                    }`}
                  >
                    {IconComponent && (
                      <IconComponent className={`w-4 h-4 ${isActive(item.path) ? 'text-primary' : colorClass}`} />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </div>
            
            {/* Categories Mobile - Accordion */}
            <div className="pt-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-1">Mercados</p>
              <Accordion type="single" collapsible className="w-full">
                {CATEGORY_MENUS.map((category) => (
                  <AccordionItem key={category.id} value={category.id} className="border-b-0">
                    <AccordionTrigger className="py-3 px-3 hover:bg-secondary rounded-lg hover:no-underline">
                      <span className="flex items-center gap-2 text-sm font-medium text-card-foreground">
                        <CategoryIcon name={category.icon} className="w-4 h-4" />
                        {category.label}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-6 pb-2">
                      <div className="space-y-1">
                        <Link
                          to={category.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2 rounded-lg text-sm text-card-foreground/70 hover:text-card-foreground hover:bg-secondary"
                        >
                          Ver todos
                        </Link>
                        {category.children.slice(0, 5).map((child) => (
                          <Link
                            key={child.id}
                            to={child.path || category.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg text-sm text-card-foreground/70 hover:text-card-foreground hover:bg-secondary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}