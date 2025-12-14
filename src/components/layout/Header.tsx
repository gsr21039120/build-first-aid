import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/formatters';
import { Search, Menu, X, Power } from 'lucide-react';

interface HeaderProps {
  maintenanceMode: boolean;
  onToggleMaintenance: () => void;
}

const navItems = [
  { path: '/', label: 'Markets', icon: '📊' },
  { path: '/catalogs', label: 'Catálogos', icon: '💿' },
  { path: '/artists', label: 'Artistas', icon: '🎤' },
  { path: '/portfolio', label: 'Portfólio', icon: '📈' },
];

export function Header({ maintenanceMode, onToggleMaintenance }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-1">
              <span className="text-2xl font-black text-foreground">musica</span>
              <span className="text-2xl font-black text-primary">.bet</span>
              <span className="ml-2 bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">BETA</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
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

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-secondary rounded-lg px-3 py-2 border border-border">
              <Search className="w-4 h-4 text-muted-foreground mr-2" />
              <Input
                type="text"
                placeholder="Buscar artista ou música..."
                className="bg-transparent border-0 text-foreground text-sm w-48 h-auto p-0 focus-visible:ring-0"
              />
            </div>

            <Button
              onClick={onToggleMaintenance}
              variant={maintenanceMode ? "destructive" : "outline"}
              size="sm"
              className="gap-2"
            >
              <Power className="w-4 h-4" />
              {maintenanceMode ? 'Ligado' : 'Desligado'}
            </Button>

            {user ? (
              <>
                <div className="hidden sm:block bg-secondary rounded-lg px-4 py-2 border border-border">
                  <span className="text-muted-foreground text-xs">Saldo</span>
                  <p className="text-foreground font-bold">{formatCurrency(profile?.balance ?? 10000)}</p>
                </div>
                <Button onClick={() => signOut()} variant="outline" size="sm">
                  Sair
                </Button>
              </>
            ) : (
              <Button onClick={() => navigate('/auth')} className="font-bold">
                Entrar
              </Button>
            )}

            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 animate-slide-up">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
