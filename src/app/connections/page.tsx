import React from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  Users, 
  MessageSquare, 
  Settings, 
  LifeBuoy, 
  Plus, 
  MoreHorizontal, 
  Search, 
  Bell, 
  Grid, 
  ChevronRight, 
  Zap,
  ShieldCheck,
  Activity,
  Cpu,
  Trash2,
  X,
  RefreshCw,
  Phone,
  LogOut
} from 'lucide-react';
import { useConnections } from './use-connections';
import { logout } from '../../services/auth-service';

const ConnectionsPage: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => {
  const { 
    stats, 
    connections, 
    loading,
    isAddingConnection, 
    setIsAddingConnection,
    newConnectionName,
    setNewConnectionName,
    handleCreate,
    handleDelete,
    refreshStatus
  } = useConnections();

  return (
    <div style={{ display: 'flex', width: '100%', background: 'var(--neutral)' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '260px', 
        background: 'white', 
        borderRight: '1px solid var(--border-subtle)', 
        display: 'flex', 
        flexDirection: 'column',
        padding: '1.5rem 1rem',
        height: '100vh',
        position: 'sticky',
        top: 0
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
            label="Painel" 
            onClick={() => onNavigate('dashboard')} 
          />
          <NavItem 
            icon={<Share2 size={20} />} 
            label="Conexões" 
            active={true}
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Contatos" 
            onClick={() => onNavigate('contacts')}
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Mensagens" 
            onClick={() => onNavigate('messages')}
          />
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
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
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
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
                placeholder="Buscar conexões..." 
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
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
                AR
              </div>
            </div>
          </div>
        </header>

        {/* Connections Content */}
        <div style={{ padding: '2rem 3rem', animation: 'fadeIn 0.5s ease-out', flex: 1 }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--tertiary)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Gerenciamento <ChevronRight size={14} /> Conexões Evolution
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Canais WhatsApp</h1>
                <p style={{ color: 'var(--tertiary)', fontSize: '1rem', maxWidth: '600px' }}>
                  Conecte suas instâncias do WhatsApp através da Evolution API para disparos em massa e automação.
                </p>
              </div>
              <button 
                className="primary" 
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1.5rem', fontWeight: 600 }}
                onClick={() => setIsAddingConnection(true)}
              >
                <Plus size={20} /> Nova Instância
              </button>
            </div>
          </div>

          {/* Small Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            {stats.map((stat, i) => (
              <div key={i} className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--tertiary)', fontWeight: 600, marginBottom: '4px' }}>{stat.label}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stat.value}</div>
                </div>
                <div style={{ color: 'var(--border-subtle)' }}>
                  {i === 0 && <Share2 size={24} />}
                  {i === 1 && <ShieldCheck size={24} />}
                  {i === 2 && <Activity size={24} />}
                  {i === 3 && <Cpu size={24} />}
                </div>
              </div>
            ))}
          </div>

          {/* Connections Grid */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--tertiary)' }}>Carregando canais...</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              {connections.map((conn) => (
                <div key={conn.id} className="card" style={{ padding: '1.5rem', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ 
                        width: '48px', 
                        height: '48px', 
                        borderRadius: '12px', 
                        background: 'var(--neutral)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: 'var(--primary)',
                        border: '1px solid var(--border-subtle)'
                      }}>
                        <Share2 size={24} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>{conn.name}</h3>
                        <span style={{ fontSize: '0.75rem', color: 'var(--tertiary)', fontWeight: 600 }}>{conn.instanceName}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => refreshStatus(conn)}
                        title="Sincronizar"
                        style={{ background: 'var(--neutral)', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <RefreshCw size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(conn.id!, conn.instanceName)}
                        title="Excluir"
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* QR Code / Status Section */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 0', background: 'var(--neutral)', borderRadius: '12px', marginBottom: '1.5rem' }}>
                    {conn.status === 'open' ? (
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ background: '#ecfdf5', color: '#10b981', padding: '12px', borderRadius: '50%', marginBottom: '1rem', display: 'inline-block' }}>
                          <ShieldCheck size={32} />
                        </div>
                        <h4 style={{ color: '#10b981', fontWeight: 700 }}>Conectado</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'center', marginTop: '0.5rem', color: 'var(--tertiary)', fontSize: '0.85rem' }}>
                          <Phone size={14} /> {conn.number || '---'}
                        </div>
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center', width: '100%', padding: '0 1rem' }}>
                        {conn.qrcode ? (
                          <div style={{ position: 'relative', display: 'inline-block' }}>
                            <div style={{ width: '240px', height: '240px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
                              <img 
                                src={conn.qrcode.startsWith('data:') ? conn.qrcode : `data:image/png;base64,${conn.qrcode}`} 
                                alt="QR Code" 
                                style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px' }} 
                              />
                            </div>
                            <div style={{ position: 'absolute', top: -10, right: -10, background: '#f59e0b', color: 'white', padding: '4px', borderRadius: '50%' }}>
                              <RefreshCw size={14} />
                            </div>
                          </div>
                        ) : (
                          <div style={{ padding: '2rem 0' }}>
                            <RefreshCw size={32} className="animate-spin" style={{ color: 'var(--tertiary)', opacity: 0.5 }} />
                            <p style={{ fontSize: '0.85rem', color: 'var(--tertiary)', marginTop: '1rem' }}>Gerando QR Code...</p>
                          </div>
                        )}
                        <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f59e0b', marginTop: '1rem' }}>Aguardando conexão...</p>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => refreshStatus(conn)}
                      style={{ 
                        flex: 1, 
                        padding: '0.75rem', 
                        borderRadius: '8px', 
                        border: '1px solid var(--border-subtle)', 
                        background: conn.status === 'open' ? 'white' : 'var(--primary)',
                        color: conn.status === 'open' ? 'var(--text-primary)' : 'white',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      {conn.status === 'open' ? 'Log de Eventos' : <><RefreshCw size={16} /> Gerar QR Code</>}
                    </button>
                    <button style={{ 
                      width: '42px', 
                      borderRadius: '8px', 
                      border: '1px solid var(--border-subtle)', 
                      background: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}>
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Add New Connection Card */}
              <div 
                onClick={() => setIsAddingConnection(true)}
                style={{ 
                  border: '2px dashed var(--border-subtle)', 
                  borderRadius: 'var(--radius-lg)', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                  background: 'rgba(255,255,255,0.4)',
                  minHeight: '340px'
                }} 
                onMouseOver={(e) => e.currentTarget.style.background = 'white'} 
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
              >
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '50%', 
                  border: '2px solid var(--border-subtle)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'var(--tertiary)',
                  marginBottom: '1rem'
                }}>
                  <Plus size={24} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Novo Canal</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--tertiary)', textAlign: 'center' }}>Inicie uma nova instância da Evolution API</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal for new connection */}
        {isAddingConnection && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            backdropFilter: 'blur(4px)'
          }}>
            <div className="card" style={{ width: '400px', padding: '2rem', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Nova Instância</h2>
                <X size={20} style={{ cursor: 'pointer' }} onClick={() => setIsAddingConnection(false)} />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Nome da Instância</label>
                <input 
                  type="text" 
                  value={newConnectionName}
                  onChange={(e) => setNewConnectionName(e.target.value)}
                  placeholder="Ex: Comercial WhatsApp"
                  style={{ 
                    width: '100%', 
                    padding: '12px', 
                    borderRadius: '8px', 
                    border: '1px solid var(--border-subtle)',
                    outline: 'none'
                  }} 
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'white', fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => setIsAddingConnection(false)}
                >
                  Cancelar
                </button>
                <button 
                  className="primary" 
                  style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', fontWeight: 600 }}
                  onClick={handleCreate}
                >
                  Criar Instância
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{ 
          padding: '1.5rem 3rem', 
          borderTop: '1px solid var(--border-subtle)', 
          background: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.75rem',
          color: 'var(--tertiary)',
          fontWeight: 600
        }}>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>Total de Canais: {connections.length}</span>
            <span style={{ color: '#10B981' }}>API Evolution: Conectada</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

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

export default ConnectionsPage;
