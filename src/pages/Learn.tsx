import { GraduationCap, CalendarCheck, User, Share2, Play, Gift, Trophy, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const LEARN_ACTIONS = [
  {
    id: 'daily_login',
    name: 'Login Diário',
    description: 'Entre na plataforma todos os dias',
    icon: CalendarCheck,
    reward: 10,
    isRepeatable: true,
    cooldown: 24,
    progress: 5,
    total: 7,
    status: 'available',
  },
  {
    id: 'complete_profile',
    name: 'Complete seu Perfil',
    description: 'Adicione foto, bio e redes sociais',
    icon: User,
    reward: 50,
    isRepeatable: false,
    cooldown: null,
    progress: 2,
    total: 4,
    status: 'in_progress',
  },
  {
    id: 'share_social',
    name: 'Compartilhe nas Redes',
    description: 'Compartilhe um ativo no Twitter ou Instagram',
    icon: Share2,
    reward: 25,
    isRepeatable: true,
    cooldown: 24,
    progress: 0,
    total: 1,
    status: 'available',
  },
  {
    id: 'watch_video',
    name: 'Assista Vídeos Educativos',
    description: 'Aprenda sobre investimentos no show business',
    icon: Play,
    reward: 15,
    isRepeatable: true,
    cooldown: null,
    progress: 3,
    total: 5,
    status: 'in_progress',
  },
  {
    id: 'first_investment',
    name: 'Primeiro Investimento',
    description: 'Faça seu primeiro investimento na plataforma',
    icon: Trophy,
    reward: 100,
    isRepeatable: false,
    cooldown: null,
    progress: 0,
    total: 1,
    status: 'available',
  },
  {
    id: 'referral',
    name: 'Convide Amigos',
    description: 'Ganhe bônus quando amigos se cadastrarem',
    icon: Gift,
    reward: 200,
    isRepeatable: true,
    cooldown: null,
    progress: 2,
    total: null,
    status: 'available',
  },
];

const EDUCATIONAL_VIDEOS = [
  {
    id: '1',
    title: 'Introdução ao FanFuel',
    description: 'Conheça a plataforma e como investir no show business',
    duration: '5:30',
    reward: 15,
    completed: true,
  },
  {
    id: '2',
    title: 'Como funcionam os FF Tokens',
    description: 'Entenda a moeda nativa da plataforma',
    duration: '8:15',
    reward: 15,
    completed: true,
  },
  {
    id: '3',
    title: 'Investindo em Música',
    description: 'Estratégias para investir em direitos autorais',
    duration: '12:00',
    reward: 15,
    completed: true,
  },
  {
    id: '4',
    title: 'Apostas e Mercados Preditivos',
    description: 'Como funcionam as apostas na FanFuel',
    duration: '10:45',
    reward: 15,
    completed: false,
  },
  {
    id: '5',
    title: 'Staking e Pools de Liquidez',
    description: 'Maximize seus ganhos com staking',
    duration: '15:20',
    reward: 15,
    completed: false,
  },
];

export default function Learn() {
  const totalEarned = 125;
  const totalAvailable = 500;

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">Learn & Earn</h1>
              <p className="text-muted-foreground">Ganhe FF Tokens enquanto aprende sobre a plataforma</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-gradient-primary border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground/70 text-sm">FF Ganhos</p>
                  <p className="text-3xl font-display font-bold text-primary-foreground">{totalEarned}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Disponível</p>
                  <p className="text-3xl font-display font-bold text-foreground">{totalAvailable}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Tarefas Completas</p>
                  <p className="text-3xl font-display font-bold text-foreground">4/6</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions Grid */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Ações Disponíveis</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {LEARN_ACTIONS.map((action) => {
            const Icon = action.icon;
            const isCompleted = action.progress >= (action.total || 1) && !action.isRepeatable;
            
            return (
              <Card key={action.id} className={`bg-card border-border ${isCompleted ? 'opacity-60' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{action.name}</h3>
                        {action.isRepeatable && (
                          <Badge variant="outline" className="text-xs border-border">
                            Diário
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                  
                  {action.total && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className="text-foreground">{action.progress}/{action.total}</span>
                      </div>
                      <Progress value={(action.progress / action.total) * 100} className="h-2" />
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center">
                        <span className="text-[8px] font-bold text-primary-foreground">FF</span>
                      </div>
                      <span className="font-bold text-foreground">+{action.reward}</span>
                    </div>
                    
                    <Button 
                      size="sm" 
                      disabled={isCompleted}
                      className={isCompleted ? 'bg-muted' : 'bg-gradient-primary hover:opacity-90'}
                    >
                      {isCompleted ? 'Completo' : 'Fazer'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Educational Videos */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Vídeos Educativos</h2>
        <div className="space-y-4">
          {EDUCATIONAL_VIDEOS.map((video) => (
            <Card key={video.id} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    video.completed ? 'bg-success/10' : 'bg-secondary'
                  }`}>
                    {video.completed ? (
                      <CheckCircle2 className="w-8 h-8 text-success" />
                    ) : (
                      <Play className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{video.title}</h3>
                      {video.completed && (
                        <Badge className="bg-success/10 text-success border-0 text-xs">
                          Assistido
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{video.description}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {video.duration}
                      </span>
                      <span className="text-xs text-primary flex items-center gap-1">
                        +{video.reward} FF
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    variant={video.completed ? 'outline' : 'default'}
                    className={video.completed ? 'border-border' : 'bg-gradient-primary hover:opacity-90'}
                    disabled
                  >
                    {video.completed ? 'Reassistir' : 'Assistir'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
