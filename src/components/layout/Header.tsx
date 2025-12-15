import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/formatters';
import { Search, Menu, X, Power, ChevronDown } from 'lucide-react';
import { FFTokenBadge } from '@/components/ff/FFTokenBadge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  maintenanceMode: boolean;
  onToggleMaintenance: () => void;
}

const categories = [
  {
    label: 'Música',
    path: '/music',
    icon: '🎵',
    submenu: [
      { path: '/music', label: 'Mercados', icon: '📊' },
      { path: '/catalogs', label: 'Catálogos', icon: '💿' },
      { path: '/artists', label: 'Artistas', icon: '🎤' },
    ]
  },
  {
    label: 'Esportes',
    path: '/sports',
    icon: '⚽',
    submenu: [
      { path: '/sports', label: 'Mercados', icon: '📊' },
      { path: '/sports?sub=atletas', label: 'Atletas', icon: '🏃' },
      { path: '/sports?sub=times', label: 'Times', icon: '🏆' },
    ]
  },
  {
    label: 'Cinema/TV',
    path: '/cinema',
    icon: '🎬',
    submenu: [
      { path: '/cinema', label: 'Mercados', icon: '📊' },
      { path: '/cinema?sub=filmes', label: 'Filmes', icon: '🎥' },
      { path: '/cinema?sub=series', label: 'Séries', icon: '📺' },
    ]
  },
  {
    label: 'Games',
    path: '/games',
    icon: '🎮',
    submenu: [
      { path: '/games', label: 'Mercados', icon: '📊' },
      { path: '/games?sub=studios', label: 'Estúdios', icon: '🏢' },
      { path: '/games?sub=titulos', label: 'Títulos', icon: '🕹️' },
    ]
  },
  {
    label: 'Literatura',
    path: '/literature',
    icon: '📚',
    submenu: [
      { path: '/literature', label: 'Mercados', icon: '📊' },
      { path: '/literature?sub=autores', label: 'Autores', icon: '✍️' },
      { path: '/literature?sub=editoras', label: 'Editoras', icon: '🏛️' },
    ]
  },
];

const mainNav = [
  { path: '/', label: 'Mercados', icon: '📊' },
  { path: '/portfolio', label: 'Portfólio', icon: '📈' },
  { path: '/store', label: 'Loja', icon: '🛒' },
  { path: '/stake', label: 'Stake', icon: '💰' },
  { path: '/learn', label: 'Aprender', icon: '🎓' },
];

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
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-1">
              <span className="text-2xl font-black text-foreground">Fan</span>
              <span className="text-2xl font-black text-primary">Fuel</span>
              <span className="ml-2 bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">BETA</span>
            </Link>

            {/* Main Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(item.path)
                      ? 'bg-primary/20 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Categories Dropdown */}
          <nav className="hidden md:flex items-center gap-1">
            {categories.map((cat) => (
              <DropdownMenu key={cat.path}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`gap-1 ${
                      isActive(cat.path)
                        ? 'bg-primary/20 text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span className="hidden xl:inline">{cat.label}</span>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuLabel>{cat.icon} {cat.label}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {cat.submenu.map((sub) => (
                    <DropdownMenuItem key={sub.path} asChild>
                      <Link to={sub.path} className="flex items-center gap-2">
                        <span>{sub.icon}</span>
                        {sub.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center bg-secondary rounded-lg px-3 py-2 border border-border">
              <Search className="w-4 h-4 text-muted-foreground mr-2" />
              <Input
                type="text"
                placeholder="Buscar..."
                className="bg-transparent border-0 text-foreground text-sm w-32 h-auto p-0 focus-visible:ring-0"
              />
            </div>

            <Button
              onClick={onToggleMaintenance}
              variant={maintenanceMode ? "destructive" : "outline"}
              size="sm"
              className="gap-1 hidden sm:flex"
            >
              <Power className="w-4 h-4" />
              <span className="hidden lg:inline">{maintenanceMode ? 'Ligado' : 'Desligado'}</span>
            </Button>

            {user ? (
              <>
                <FFTokenBadge amount={profile?.balance ?? 10000} size="sm" />
                <Button onClick={() => signOut()} variant="outline" size="sm">
                  Sair
                </Button>
              </>
            ) : (
              <Button onClick={() => navigate('/auth')} className="font-bold" size="sm">
                Entrar
              </Button>
            )}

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
            <div className="flex flex-wrap gap-1 pb-2 border-b border-border">
              {mainNav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(item.path)
                      ? 'bg-primary/20 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
            
            {/* Categories Mobile */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {categories.map((cat) => (
                <Link
                  key={cat.path}
                  to={cat.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                    isActive(cat.path)
                      ? 'bg-primary/20 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  {cat.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
