import { Wrench } from 'lucide-react';

export function MaintenanceOverlay() {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
      <div className="text-center p-8">
        <Wrench className="w-16 h-16 text-primary mx-auto mb-6 animate-pulse" />
        <h1 className="text-3xl font-black text-foreground mb-2">
          Em Manutenção
        </h1>
        <p className="text-muted-foreground">
          Estamos melhorando a plataforma. Voltamos em breve!
        </p>
      </div>
    </div>
  );
}
