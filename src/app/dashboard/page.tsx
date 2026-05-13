import React from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  Users, 
  MessageSquare, 
  Settings, 
  LifeBuoy, 
  Search, 
  Bell, 
  Grid, 
  ChevronRight, 
  Plus, 
  Download, 
  Calendar,
  Zap,
  Activity,
  UserPlus,
  Send,
  LogOut
} from 'lucide-react';
import { useDashboard } from './use-dashboard';
import { logout } from '../../services/auth-service';
import { formatStatusColor, getTrendColor } from './utils';

const DashboardPage: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => {
  const { activeTab, setActiveTab, stats, recentActivity } = useDashboard();

  return (
    <div style={{ display: 'flex', width: '100%', background: 'var(--neutral)' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '260px', 
        background: 'white', 
        borderRight: '1px solid var(--border-subtle)', 
        display: 'flex', 
        flexDirection: 'column',
        padding: '1.5rem 1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem', padding: '0 0.5rem' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '8px', borderRadius: '8px' }}>
            <Zap size={24} fill="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>SaaS Corporativo</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--tertiary)' }}>Operações Globais</span>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard Principal" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<Share2 size={20} />} 
            label="Conexões" 
            onClick={() => onNavigate('connections')}
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Contatos" 
            onClick={() => onNavigate('contacts')}
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Mensagens" 
            active={activeTab === 'messages'}
            onClick={() => onNavigate('messages')} 
          />
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="glass-effect" style={{ padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Mudar Organização</span>
              <Share2 size={14} />
            </div>
          </div>
          <NavItem icon={<Settings size={20} />} label="Configurações" />
          <NavItem icon={<LifeBuoy size={20} />} label="Suporte" />
          <NavItem 
            icon={<LogOut size={20} />} 
            label="Sair da Conta" 
            onClick={async () => {
              if (window.confirm('Deseja realmente sair?')) {
                await logout();
              }
            }} 
          />
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <header style={{ 
          height: '70px', 
          background: 'white', 
          borderBottom: '1px solid var(--border-subtle)', 
          display: 'flex', 
          alignItems: 'center', 
          padding: '0 2rem',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, maxWidth: '500px' }}>
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Nexus Core</h2>
            <div style={{ 
              position: 'relative', 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center' 
            }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', color: 'var(--tertiary)' }} />
              <input 
                type="text" 
                placeholder="Buscar dados operacionais..." 
                style={{ 
                  width: '100%', 
                  padding: '10px 10px 10px 40px', 
                  borderRadius: '10px', 
                  border: 'none', 
                  background: 'var(--neutral)',
                  outline: 'none',
                  fontSize: '0.9rem'
                }} 
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Bell size={20} style={{ color: 'var(--secondary)', cursor: 'pointer' }} />
            <Grid size={20} style={{ color: 'var(--secondary)', cursor: 'pointer' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '1.5rem', borderLeft: '1px solid var(--border-subtle)' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Alex Rivera</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--tertiary)' }}>Diretor de Ops</div>
              </div>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
                AR
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div style={{ padding: '2rem', animation: 'fadeIn 0.5s ease-out' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <div>
              <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Visão Geral Operacional</h1>
              <p style={{ color: 'var(--tertiary)', fontSize: '0.95rem' }}>Métricas de desempenho em tempo real para o cluster de Operações Globais.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button style={{ 
                padding: '12px 20px', 
                borderRadius: '12px', 
                background: 'white', 
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}>
                <Calendar size={18} />
                Últimos 7 Dias
              </button>
              <button className="primary" style={{ 
                padding: '12px 24px', 
                borderRadius: '12px', 
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}>
                <Download size={18} />
                Relatório
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <StatCard 
              icon={<Share2 size={22} />} 
              label="Conexões Ativas" 
              value={stats.activeConnections} 
              trend="+12%" 
              trendText="vs mês ant." 
            />
            <StatCard 
              icon={<Users size={22} />} 
              label="Total de Contatos" 
              value={stats.totalContacts} 
              trend="+5.4%" 
              trendText="novos leads" 
            />
            <StatCard 
              icon={<MessageSquare size={22} />} 
              label="Mensagens Enviadas" 
              value={stats.totalMessages} 
              trend="+28%" 
              trendText="engajamento" 
            />
            <StatCard 
              icon={<Activity size={22} />} 
              label="Uptime Sistema" 
              value="99.9%" 
              trend="Estável" 
              trendText="Global" 
              status="success"
            />
          </div>

          {/* Middle Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="card" style={{ minHeight: '350px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Volume de Mensagens</h3>
                  <p style={{ color: 'var(--tertiary)', fontSize: '0.85rem' }}>Métricas de desempenho dos últimos 7 dias</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', fontWeight: 500 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div> Enviadas
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--tertiary)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#CBD5E1' }}></div> Recebidas
                  </span>
                </div>
              </div>
              
              {/* Fake Chart Illustration */}
              <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 1rem' }}>
                {[40, 60, 45, 90, 65, 80, 50].map((h, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', flex: 1 }}>
                    <div style={{ width: '60%', background: 'var(--primary)', height: `${h}%`, borderRadius: '4px 4px 0 0', opacity: 0.1 + (h/100) }}></div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--tertiary)' }}>{['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Ações Rápidas</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <QuickAction icon={<UserPlus size={24} />} label="Novo Contato" />
                <QuickAction icon={<Send size={24} />} label="Transmissão" />
                <QuickAction icon={<Activity size={24} />} label="Log de Auditoria" />
                <QuickAction icon={<Share2 size={24} />} label="Integrações" />
              </div>
              <div style={{ 
                padding: '1.25rem', 
                borderRadius: '12px', 
                border: '1px dashed var(--tertiary)', 
                background: 'rgba(248, 250, 252, 0.5)' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--secondary)' }}>Plano Atual: <strong>Enterprise Pro</strong></span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#E2E8F0', borderRadius: '4px', marginBottom: '0.5rem', overflow: 'hidden' }}>
                  <div style={{ width: '75%', height: '100%', background: 'var(--primary)', borderRadius: '4px' }}></div>
                </div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--secondary)' }}>75% DA COTA DE DADOS UTILIZADA</div>
              </div>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem' }}>Atividade Recente</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>Ver Tudo</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--neutral)', borderBottom: '1px solid var(--border-subtle)' }}>
                  <th style={tableHeaderStyle}>Usuário / Origem</th>
                  <th style={tableHeaderStyle}>Ação</th>
                  <th style={tableHeaderStyle}>Status</th>
                  <th style={tableHeaderStyle}>Data/Hora</th>
                  <th style={tableHeaderStyle}>Referência</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((activity) => (
                  <tr key={activity.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={tableCellStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ 
                          width: '32px', 
                          height: '32px', 
                          borderRadius: '50%', 
                          background: 'var(--neutral)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          color: 'var(--secondary)'
                        }}>
                          {activity.initial}
                        </div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{activity.user}</span>
                      </div>
                    </td>
                    <td style={{ ...tableCellStyle, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{activity.action}</td>
                    <td style={tableCellStyle}>
                      <span style={{ 
                        padding: '4px 10px', 
                        borderRadius: '6px', 
                        fontSize: '0.7rem', 
                        fontWeight: 700,
                        ...formatStatusColor(activity.status)
                      }}>
                        {activity.status}
                      </span>
                    </td>
                    <td style={{ ...tableCellStyle, fontSize: '0.85rem', color: 'var(--tertiary)' }}>{activity.time}</td>
                    <td style={{ ...tableCellStyle, fontSize: '0.85rem', color: 'var(--tertiary)' }}>{activity.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Floating Action Button */}
        <button style={{ 
          position: 'fixed', 
          bottom: '2rem', 
          right: '2rem', 
          width: '56px', 
          height: '56px', 
          borderRadius: '50%', 
          background: 'black', 
          color: 'white', 
          border: 'none', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)',
          cursor: 'pointer'
        }}>
          <Plus size={28} />
        </button>
      </main>
    </div>
  );
};

// Sub-components
const NavItem = ({ icon, label, active = false, onClick }: any) => (
  <div 
    onClick={onClick}
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '0.75rem', 
      padding: '0.75rem 1rem', 
      borderRadius: '10px', 
      cursor: 'pointer',
      background: active ? 'var(--neutral)' : 'transparent',
      color: active ? 'var(--primary)' : 'var(--tertiary)',
      fontWeight: active ? 600 : 500,
      transition: 'var(--transition-smooth)',
      border: active ? '1px solid var(--border-subtle)' : '1px solid transparent'
    }}
  >
    {icon}
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
    {active && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
  </div>
);

const StatCard = ({ label, value, change, trend }: any) => (
  <div className="card" style={{ padding: '1.5rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
      <div style={{ 
        background: 'var(--neutral)', 
        color: 'var(--secondary)', 
        padding: '8px', 
        borderRadius: '8px',
        border: '1px solid var(--border-subtle)'
      }}>
        {label === 'Conexões Ativas' && <Share2 size={20} />}
        {label === 'Total de Contatos' && <Users size={20} />}
        {label === 'Mensagens Enviadas Hoje' && <MessageSquare size={20} />}
        {label === 'Uptime do Sistema' && <Zap size={20} />}
      </div>
      <span style={{ 
        fontSize: '0.75rem', 
        fontWeight: 700, 
        color: getTrendColor(trend) 
      }}>
        {change}
      </span>
    </div>
    <div style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>{value}</div>
    <div style={{ fontSize: '0.75rem', color: 'var(--tertiary)', fontWeight: 500 }}>{label}</div>
  </div>
);

const QuickAction = ({ icon, label }: any) => (
  <button style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center',
    gap: '0.75rem',
    padding: '1.5rem 1rem',
    borderRadius: '12px',
    border: '1px solid var(--border-subtle)',
    background: 'white',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)'
  }} className="quick-action-btn">
    <div style={{ color: 'var(--secondary)' }}>{icon}</div>
    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</span>
  </button>
);

const tableHeaderStyle: React.CSSProperties = {
  textAlign: 'left',
  padding: '1rem 2rem',
  fontSize: '0.75rem',
  color: 'var(--tertiary)',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.05em'
};

const tableCellStyle: React.CSSProperties = {
  padding: '1.25rem 2rem'
};

export default DashboardPage;
