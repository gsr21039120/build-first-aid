import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { 
  Search, Menu, X, Power, 
  TrendingUp, GraduationCap, Users, ShoppingBag, PiggyBank 
} from 'lucide-react';
import { FFTokenBadge } from '@/components/ff/FFTokenBadge';
import { MegaMenu } from './MegaMenu';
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
};

const iconColors: Record<string, string> = {
  TrendingUp: 'text-cyan-400',
  GraduationCap: 'text-amber-400',
  Users: 'text-violet-400',
  ShoppingBag: 'text-rose-400',
  PiggyBank: 'text-lime-400',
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
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 flex-shrink-0">
            <span className="text-2xl font-black text-foreground">Fan</span>
            <span className="text-2xl font-black text-primary">Fuel</span>
            <span className="ml-2 bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">BETA</span>
          </Link>

          {/* Center: Categories MegaMenu */}
          <div className="hidden lg:flex flex-1 justify-center mx-4">
            <MegaMenu />
          </div>

          {/* Right Side: Main Nav + Actions */}
          <div className="flex items-center gap-2">
            {/* Main Navigation - Desktop */}
            <nav className="hidden lg:flex items-center gap-1">
              {MAIN_NAV.map((item) => {
                const IconComponent = mainNavIcons[item.icon];
                const colorClass = iconColors[item.icon] || 'text-primary';
                
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`px-2 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                      isActive(item.path)
                        ? 'bg-primary/20 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                    }`}
                  >
                    {IconComponent && (
                      <IconComponent className={`w-3.5 h-3.5 ${isActive(item.path) ? 'text-primary' : colorClass}`} />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Divider */}
            <div className="hidden lg:block w-px h-6 bg-border mx-2" />

            {/* Search */}
            <div className="hidden xl:flex items-center bg-secondary rounded-lg px-2 py-1.5 border border-border">
              <Search className="w-3.5 h-3.5 text-muted-foreground mr-1.5" />
              <Input
                type="text"
                placeholder="Buscar..."
                className="bg-transparent border-0 text-foreground text-xs w-24 h-auto p-0 focus-visible:ring-0"
              />
            </div>

            {/* Maintenance Toggle */}
            <Button
              onClick={onToggleMaintenance}
              variant={maintenanceMode ? "destructive" : "outline"}
              size="sm"
              className="gap-1 hidden sm:flex h-7 px-2 text-xs"
            >
              <Power className="w-3.5 h-3.5" />
            </Button>

            {/* User Actions */}
            {user ? (
              <>
                <FFTokenBadge amount={profile?.balance ?? 10000} size="sm" />
                <Button onClick={() => signOut()} variant="outline" size="sm" className="h-7 px-2 text-xs">
                  Sair
                </Button>
              </>
            ) : (
              <Button onClick={() => navigate('/auth')} className="font-bold h-7 px-3 text-xs" size="sm">
                Entrar
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-foreground"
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
            <div className="flex flex-wrap gap-1 pb-3 border-b border-border">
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
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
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
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-1">Investimentos</p>
              <Accordion type="single" collapsible className="w-full">
                {CATEGORY_MENUS.map((category) => (
                  <AccordionItem key={category.id} value={category.id} className="border-b-0">
                    <AccordionTrigger className="py-3 px-3 hover:bg-secondary rounded-lg hover:no-underline">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <CategoryIcon name={category.icon} className="w-4 h-4" />
                        {category.label}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-6 pb-2">
                      <div className="space-y-1">
                        <Link
                          to={category.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary"
                        >
                          Ver todos
                        </Link>
                        {category.children.slice(0, 5).map((child) => (
                          <Link
                            key={child.id}
                            to={child.path || category.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary"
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