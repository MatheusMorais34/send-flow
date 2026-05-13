import React from 'react';
import {
  LayoutDashboard,
  Share2,
  Users,
  MessageSquare,
  Settings,
  LifeBuoy,
  Send,
  Trash2,
  Zap,
  Calendar,
  Clock,
  CheckCircle2,
  Clock3,
  Smartphone,
  LogOut,
  Bell,
  Grid,
  Search
} from 'lucide-react';
import { useMessages } from './use-messages';
import { logout } from '../../services/auth-service';

const MessagesPage: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => {
  const {
    messages,
    contacts,
    connections,
    loading,
    filter,
    setFilter,
    selectedConnectionId,
    setSelectedConnectionId,
    selectedContactIds,
    toggleContactSelection,
    messageText,
    setMessageText,
    scheduledDate,
    setScheduledDate,
    scheduledTime,
    setScheduledTime,
    handleSend,
    handleDelete
  } = useMessages();

  // Função robusta para formatar datas (JS Date ou Firebase Timestamp)
  const formatDate = (date: any) => {
    if (!date) return 'Sem data';
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      if (isNaN(d.getTime())) return 'Data inválida';
      
      return d.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Erro na data';
    }
  };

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
            active={true} 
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
            <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', color: 'var(--tertiary)' }} />
              <input 
                type="text" 
                placeholder="Buscar mensagens..." 
                style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '10px', border: 'none', background: 'var(--neutral)', outline: 'none', fontSize: '0.9rem' }} 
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

        <div style={{ padding: '2rem' }} className="animate-fade-in">
          {/* Page Title & Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Transmissões</h1>
              <p style={{ color: 'var(--tertiary)', fontSize: '0.95rem' }}>Gerencie e agende disparos via Evolution API.</p>
            </div>
            
            <div style={{ display: 'flex', gap: '0.75rem', background: 'white', padding: '6px', borderRadius: '14px', border: '1px solid var(--border-subtle)' }}>
              <FilterButton active={filter === 'all'} label="Tudo" onClick={() => setFilter('all')} />
              <FilterButton active={filter === 'sent'} label="Enviadas" onClick={() => setFilter('sent')} />
              <FilterButton active={filter === 'scheduled'} label="Agendadas" onClick={() => setFilter('scheduled')} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            
            {/* Nova Mensagem */}
            <section className="card" style={{ flex: 1.2, padding: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Send size={24} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Novo Disparo Real</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                
                {/* Canal de Conexão */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Canal de Disparo</label>
                  <select 
                    value={selectedConnectionId}
                    onChange={(e) => setSelectedConnectionId(e.target.value)}
                    style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', outline: 'none', fontWeight: 600, fontSize: '0.95rem' }}
                  >
                    <option value="">Selecione um WhatsApp ativo</option>
                    {connections.map(conn => (
                      <option key={conn.id} value={conn.id}>{conn.name} ({conn.instanceName})</option>
                    ))}
                  </select>
                </div>

                {/* Seleção de Contatos */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Destinatários ({selectedContactIds.length})</label>
                  <div style={{ 
                    maxHeight: '160px', 
                    overflowY: 'auto', 
                    border: '1.5px solid var(--border-subtle)', 
                    borderRadius: '16px', 
                    padding: '0.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    {contacts.map(contact => (
                      <div 
                        key={contact.id} 
                        onClick={() => toggleContactSelection(contact.id!)}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.75rem', 
                          padding: '0.5rem', 
                          borderRadius: '8px',
                          background: selectedContactIds.includes(contact.id!) ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ 
                          width: '18px', 
                          height: '18px', 
                          borderRadius: '4px', 
                          border: '2px solid var(--primary)',
                          background: selectedContactIds.includes(contact.id!) ? 'var(--primary)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {selectedContactIds.includes(contact.id!) && <CheckCircle2 size={12} color="white" />}
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{contact.name}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--tertiary)', marginLeft: 'auto' }}>{contact.phone}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conteúdo da Mensagem */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Mensagem (Evolution API)</label>
                  <textarea 
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Digite sua mensagem aqui... Utilize variáveis como {nome} se implementado no backend."
                    style={{ width: '100%', height: '150px', padding: '1rem', borderRadius: '16px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', outline: 'none', resize: 'none', fontWeight: 500, lineHeight: '1.6' }}
                  />
                </div>

                {/* Agendamento */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Data</label>
                    <div style={{ position: 'relative' }}>
                      <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                      <input 
                        type="date" 
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '12px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', outline: 'none', fontWeight: 600 }}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Horário</label>
                    <div style={{ position: 'relative' }}>
                      <Clock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                      <input 
                        type="time" 
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '12px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', outline: 'none', fontWeight: 600 }}
                      />
                    </div>
                  </div>
                </div>

                <button 
                  className="primary" 
                  onClick={handleSend}
                  disabled={loading || selectedContactIds.length === 0 || !messageText || !selectedConnectionId}
                  style={{ padding: '1.25rem', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1rem', marginTop: '1rem', opacity: (loading || selectedContactIds.length === 0 || !messageText || !selectedConnectionId) ? 0.7 : 1 }}
                >
                  {loading ? 'Processando...' : <><Zap size={20} fill="white" /> Iniciar Transmissão</>}
                </button>
              </div>
            </section>

            {/* Histórico de Envios */}
            <section style={{ flex: 0.8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <Clock3 size={20} style={{ color: 'var(--tertiary)' }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Últimas Atividades</h3>
              </div>

              {messages.length === 0 ? (
                <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--tertiary)' }}>
                  Nenhuma mensagem registrada.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {messages.map((msg) => (
                    <div key={msg.id} className="card" style={{ padding: '1.25rem', position: 'relative' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ 
                            padding: '4px 10px', 
                            borderRadius: '20px', 
                            fontSize: '0.7rem', 
                            fontWeight: 700, 
                            textTransform: 'uppercase',
                            background: msg.status === 'sent' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                            color: msg.status === 'sent' ? '#10b981' : '#f59e0b',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}>
                            {msg.status === 'sent' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                            {msg.status === 'sent' ? 'Enviada' : 'Agendada'}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--tertiary)', fontWeight: 600 }}>
                            {formatDate(msg.createdAt)}
                          </span>
                        </div>
                        <button 
                          onClick={() => handleDelete(msg.id!)}
                          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', opacity: 0.6 }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      <p style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--secondary)', lineHeight: '1.5', margin: '0 0 1rem 0' }}>
                        {msg.text}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--tertiary)' }}>
                          <Users size={14} /> {msg.destinatariosCount || 1} contatos
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--tertiary)' }}>
                          <Smartphone size={14} /> Evolution API
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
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
      padding: '0.85rem 1rem', 
      borderRadius: '12px', 
      cursor: 'pointer',
      background: active ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
      color: active ? 'var(--primary)' : 'var(--tertiary)',
      fontWeight: active ? 700 : 500,
      transition: 'all 0.2s'
    }}
  >
    {icon}
    <span style={{ fontSize: '0.95rem' }}>{label}</span>
    {active && <div style={{ width: '4px', height: '18px', background: 'var(--primary)', borderRadius: '10px', marginLeft: 'auto' }}></div>}
  </div>
);

const FilterButton = ({ active, label, onClick }: any) => (
  <button 
    onClick={onClick}
    style={{ 
      padding: '8px 16px', 
      borderRadius: '10px', 
      border: 'none', 
      background: active ? 'var(--neutral)' : 'transparent',
      color: active ? 'var(--primary)' : 'var(--tertiary)',
      fontSize: '0.85rem',
      fontWeight: active ? 700 : 600,
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}
  >
    {label}
  </button>
);

export default MessagesPage;
