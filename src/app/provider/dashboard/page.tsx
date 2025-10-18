import { Calendar, Clock, DollarSign, Scissors } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'BarberFlow | Dashboard',
  description: 'Visão geral da sua barbearia'
}

const DashboardPage = () => {
  return (
    <div className="container-fluid min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="animate-fade-in mb-8">
          <div className="mb-2 flex items-center gap-3">
            <div className="bg-gradient-primary flex h-12 w-12 items-center justify-center rounded-xl">
              <Scissors size={18} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Visão geral da sua barbearia
              </p>
            </div>
          </div>
        </div>
        <div className="animate-scale-in mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* CARDS */}
          <div className="stat-card card-premium group cursor-default">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-muted-foreground mb-1 text-sm">
                  Faturamento Hoje
                </p>
                <p className="text-2xl font-bold">R$ 450,00</p>
                <p className="text-success mt-2 flex items-center gap-1 text-xs">
                  <span>↑</span>
                  <span>12%</span>
                </p>
              </div>
              <div className="bg-primary/10 group-hover:bg-primary/20 flex h-12 w-12 items-center justify-center rounded-lg transition-colors">
                <DollarSign size={24} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="stat-card card-premium group cursor-default">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-muted-foreground mb-1 text-sm">
                  Agendamentos Hoje
                </p>
                <p className="text-2xl font-bold">12</p>
                <p className="text-success mt-2 flex items-center gap-1 text-xs">
                  <span>↑</span>
                  <span>5%</span>
                </p>
              </div>
              <div className="bg-primary/10 group-hover:bg-primary/20 flex h-12 w-12 items-center justify-center rounded-lg transition-colors">
                <Calendar size={24} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="stat-card card-premium group cursor-default">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-muted-foreground mb-1 text-sm">
                  Serviços Concluídos
                </p>
                <p className="text-2xl font-bold">37</p>
                <p className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                  <span>+8 este mês</span>
                </p>
              </div>
              <div className="bg-primary/10 group-hover:bg-primary/20 flex h-12 w-12 items-center justify-center rounded-lg transition-colors">
                <Scissors size={24} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="stat-card card-premium group cursor-default">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-muted-foreground mb-1 text-sm">
                  Próximo Cliente
                </p>
                <p className="text-2xl font-bold">14:00</p>
                <p className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                  <span>João Silva - Corte + Barba</span>
                </p>
              </div>
              <div className="bg-primary/10 group-hover:bg-primary/20 flex h-12 w-12 items-center justify-center rounded-lg transition-colors">
                <Clock size={24} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* DashboardPage */}
    </div>
  );
};

export default DashboardPage;
