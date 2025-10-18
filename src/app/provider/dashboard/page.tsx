import {
  Calendar,
  Clock,
  DollarSign,
  Plus,
  Scissors,
  Users,
} from "lucide-react";
import { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export const metadata: Metadata = {
  title: "BarberFlow | Dashboard",
  description: "Visão geral da sua barbearia",
};

const data = {
  appointments: [
    {
      id: 1,
      name: "Pedro Reis",
      service: "Corte + Barba",
      status: "confirmed",
      serviceTime: "11:30",
    },
    {
      id: 2,
      name: "Renato Quinto",
      service: "Corte Tradicional",
      status: "confirmed",
      serviceTime: "10:00",
    },
    {
      id: 3,
      name: "Givaldo Oliveira",
      service: "Barba",
      status: "done",
      serviceTime: "09:00",
    },
  ],
};

const DashboardPage = () => {
  return (
    <div className="container-fluid min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="animate-fade-in mb-8">
          <div className="mb-2 flex items-center gap-3">
            <div className="bg-gradient-primary flex h-12 w-12 items-center justify-center rounded-xl">
              <Scissors size={26} />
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
          {/* FIM DOS CARDS */}
        </div>
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="stat-card card-premium animate-fade-in lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Próximos Agendamentos</h2>
              <button className="ring-offset-background disbaled:opacity-50 hover:bg-primary/90 bg-gradient-primary btn-glow inline-flex h-9 items-center justify-center gap-2 rounded-md px-3 text-sm transition-colors hover:opacity-90">
                <Plus size={12} />
                Novo
              </button>
            </div>
            <div className="space-y-3">
              {/* AGENDAMENTOS */}
              {data.appointments.map((ap, index) => (
                <div
                  key={ap.id}
                  className="bg-muted/30 border-border/50 hover:border-primary/50 group cursor-pointer rounded-lg border p-4 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 group-hover:bg-primary/20 flex h-16 w-16 flex-col items-center justify-center rounded-lg transition-colors">
                        <Clock className="text-primary mb-1 h-5" />
                        <span className="text-xs font-medium">{ap.serviceTime}</span>
                      </div>
                      <div>
                        <p className="font-medium">{ap.name}</p>
                        <p className="text-muted-foreground text-sm">
                          {ap.service}
                        </p>
                      </div>
                    </div>
                    <div className="flex-items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`text-primary bg-primary/10 border-primary/20
                          ${ap.status !== null && ap.status === 'done'? 'text-success bg-success/10 border-success/20' : ''}
                          `
                        }
                      >
                        Confirmado
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}

              {/* <div className="bg-muted/30 border-border/50 hover:border-primary/50 group cursor-pointer rounded-lg border p-4 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 group-hover:bg-primary/20 flex h-16 w-16 flex-col items-center justify-center rounded-lg transition-colors">
                      <Clock className="text-primary mb-1 h-5" />
                      <span className="text-xs font-medium">10:00</span>
                    </div>
                    <div>
                      <p className="font-medium">Renato Quinto</p>
                      <p className="text-muted-foreground text-sm">
                        Corte Tradicional
                      </p>
                    </div>
                  </div>
                  <div className="flex-items-center gap-2">
                    <Badge
                      variant="outline"
                      className="text-primary bg-primary/10 border-primary/20"
                    >
                      Confirmado
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="bg-muted/30 border-border/50 hover:border-primary/50 group cursor-pointer rounded-lg border p-4 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 group-hover:bg-primary/20 flex h-16 w-16 flex-col items-center justify-center rounded-lg transition-colors">
                      <Clock className="text-primary mb-1 h-5" />
                      <span className="text-xs font-medium">09:00</span>
                    </div>
                    <div>
                      <p className="font-medium">Givaldo Oliveira</p>
                      <p className="text-muted-foreground text-sm">Barba</p>
                    </div>
                  </div>
                  <div className="flex-items-center gap-2">
                    <Badge
                      variant="outline"
                      className="text-success bg-success/10 border-success/20"
                    >
                      Concluído
                    </Badge>
                  </div>
                </div>
              </div> */}
              {/* FIM DOS AGENDAMENTOS */}
            </div>
          </div>
          <div className="animate-fade-in space-y-6">
            <div className="stat-card card-premium">
              <h3 className="mb-4 text-lg font-semibold">Ações Rápidas</h3>
              <div className="space-y-3">
                <button className="ring-offset-background bg-background hover:text-accent-foreground border-border hover:border-primary/50 hover:bg-card-hover inline-flex h-10 w-full items-center justify-start gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50">
                  <Calendar className="mr-3 h-4 w-4" />
                  Ver Agenda Completa
                </button>
                <button className="ring-offset-background bg-background hover:text-accent-foreground border-border hover:border-primary/50 hover:bg-card-hover inline-flex h-10 w-full items-center justify-start gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50">
                  <Users className="mr-3 h-4 w-4" />
                  Gerenciar Clientes
                </button>
                <button className="ring-offset-background bg-background hover:text-accent-foreground border-border hover:border-primary/50 hover:bg-card-hover inline-flex h-10 w-full items-center justify-start gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50">
                  <DollarSign className="mr-3 h-4 w-4" />
                  Relatório Financeiro
                </button>
              </div>
            </div>
            <div className="card-premium stat-card bg-gradient-primary text-white">
              <h3 className="mb-2 text-lg font-semibold">Meta Mensal</h3>
              <p className="mb-2 text-2xl font-bold">R$ 8.500 / R$ 12.000</p>
              <Progress value={71} />
              <p className="text-sm text-white/90">71% da meta alcançanda</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="stat-card card-premium animate-fade-in lg:col-span-4">
            <div className="mb-6 flex items-center">
              <h2 className="text-xl font-semibold">Atividade Recente</h2>
            </div>
            <div className="space-y-3">
              {/* ATIVIDADE RECENTE */}
              <div className="flex items-start gap-3">
                <div className="bg-primary mt-2 h-2 w-2 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-foreground text-sm font-medium">
                    Novo agendamento
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Lucas Oliveira agendou Corte + Barba para hoje às 18:00
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Há 5 minutos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-muted-foreground mt-2 h-2 w-2 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-foreground text-sm font-medium">
                    Cancelamento
                  </p>
                  <p className="text-muted-foreground text-xs">
                    André Souza cancelou agendamento de hoje às 13:00
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Há 1 hora
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-muted-foreground mt-2 h-2 w-2 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-foreground text-sm font-medium">
                    Novo cliente
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Rafael Costa se cadastrou no sistema
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Há 2 horas
                  </p>
                </div>
              </div>
              {/* FIM DA ATIVIDADE RECENTE */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
