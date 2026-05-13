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
  ChevronRight,
  Zap,
  Calendar,
  Clock,
  CheckCircle2,
  Clock3,
  Smartphone,
  LogOut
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
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: 'var(--neutral)' }}>
      {/* Sidebar - Fixa */}
      <aside style={{
        width: '260px',
        background: 'white',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 1rem',
        position: 'fixed',
        height: '100vh',
        zIndex: 10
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
          <NavItem icon={<LayoutDashboard size={20} />} label="Painel" onClick={() => onNavigate('dashboard')} />
          <NavItem icon={<Share2 size={20} />} label="Conexões" onClick={() => onNavigate('connections')} />
          <NavItem icon={<Users size={20} />} label="Contatos" onClick={() => onNavigate('contacts')} />
          <NavItem icon={<MessageSquare size={20} />} label="Mensagens" active={true} />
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
      <main style={{ flex: 1, marginLeft: '260px', padding: '2.5rem' }}>
        <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
              Transmissões WhatsApp
            </h1>
            <p style={{ color: 'var(--tertiary)', fontWeight: 500 }}>Gerencie e agende disparos via Evolution API</p>
          </div>
          
          <div style={{ display: 'flex', gap: '0.75rem', background: 'white', padding: '6px', borderRadius: '14px', border: '1px solid var(--border-subtle)' }}>
            <FilterButton active={filter === 'all'} label="Tudo" onClick={() => setFilter('all')} />
            <FilterButton active={filter === 'sent'} label="Enviadas" onClick={() => setFilter('sent')} />
            <FilterButton active={filter === 'scheduled'} label="Agendadas" onClick={() => setFilter('scheduled')} />
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2.5rem' }}>
          
          {/* Nova Mensagem */}
          <section className="card" style={{ padding: '2.5rem' }}>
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
                        padding: '0.75rem 1rem', 
                        borderRadius: '10px', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '1rem',
                        background: selectedContactIds.includes(contact.id!) ? 'rgba(37, 99, 235, 0.05)' : 'transparent',
                        transition: 'all 0.2s',
                        border: selectedContactIds.includes(contact.id!) ? '1px solid rgba(37, 99, 235, 0.1)' : '1px solid transparent'
                      }}
                    >
                      <div style={{ width: '20px', height: '20px', borderRadius: '6px', border: '2px solid var(--primary)', background: selectedContactIds.includes(contact.id!) ? 'var(--primary)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {selectedContactIds.includes(contact.id!) && <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: '1.5px' }}></div>}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{contact.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--tertiary)' }}>{contact.phone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mensagem */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Conteúdo da Mensagem</label>
                <textarea 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Escreva sua mensagem aqui..."
                  style={{ width: '100%', height: '140px', padding: '1.25rem', borderRadius: '16px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', outline: 'none', resize: 'none', fontSize: '1rem', lineHeight: '1.6' }}
                />
              </div>

              {/* Agendamento */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Data do Disparo</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--tertiary)' }} />
                    <input 
                      type="date" 
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      style={{ width: '100%', padding: '1rem 1rem 1rem 3.25rem', borderRadius: '14px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', fontWeight: 600 }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Hora do Disparo</label>
                  <div style={{ position: 'relative' }}>
                    <Clock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--tertiary)' }} />
                    <input 
                      type="time" 
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      style={{ width: '100%', padding: '1rem 1rem 1rem 3.25rem', borderRadius: '14px', border: '1.5px solid var(--border-subtle)', background: 'var(--neutral)', fontWeight: 600 }}
                    />
                  </div>
                </div>
              </div>

              <button 
                className="primary" 
                onClick={handleSend}
                disabled={!messageText.trim() || selectedContactIds.length === 0 || !selectedConnectionId}
                style={{ width: '100%', padding: '1.25rem', borderRadius: '16px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', fontSize: '1.1rem', boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)' }}
              >
                <Send size={22} /> {scheduledDate ? 'Agendar Disparo' : 'Enviar Agora'}
              </button>
            </div>
          </section>

          {/* Histórico */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Histórico Recente</h3>
              <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'white', border: '1px solid var(--border-subtle)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)' }}>{messages.length}</span>
            </div>

            {loading ? (
              <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--tertiary)', fontWeight: 600 }}>Carregando dados...</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {messages.map(msg => (
                  <div key={msg.id} className="card" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                    {/* Status Bar */}
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: msg.status === 'sent' ? '#10b981' : '#f59e0b' }}></div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ color: msg.status === 'sent' ? '#10b981' : '#f59e0b' }}>
                          {msg.status === 'sent' ? <CheckCircle2 size={18} /> : <Clock3 size={18} />}
                        </div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {formatDate(msg.scheduledAt)}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, padding: '4px 8px', borderRadius: '6px', background: 'var(--neutral)', color: 'var(--tertiary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Smartphone size={12} /> {connections.find(c => c.id === msg.connectionId)?.name || 'Canal'}
                        </div>
                        <button onClick={() => handleDelete(msg.id!)} style={{ background: 'none', border: 'none', color: 'var(--border-subtle)', cursor: 'pointer' }}><Trash2 size={18} /></button>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--secondary)', background: 'var(--neutral)', padding: '1rem', borderRadius: '12px', marginBottom: '1rem' }}>
                      {msg.text}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)' }}>
                        DESTINATÁRIOS: {msg.contactIds.length}
                      </span>
                      <ChevronRight size={16} style={{ color: 'var(--border-subtle)' }} />
                    </div>
                  </div>
                ))}
                
                {messages.length === 0 && (
                  <div style={{ padding: '4rem', textAlign: 'center', background: 'white', borderRadius: '24px', border: '2px dashed var(--border-subtle)' }}>
                    <MessageSquare size={32} style={{ color: 'var(--border-subtle)', marginBottom: '1rem' }} />
                    <p style={{ color: 'var(--tertiary)', fontWeight: 600 }}>Nenhum disparo encontrado</p>
                  </div>
                )}
              </div>
            )}
          </section>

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
      padding: '0.5rem 1.25rem', 
      borderRadius: '10px', 
      border: 'none', 
      background: active ? 'var(--primary)' : 'transparent',
      color: active ? 'white' : 'var(--tertiary)',
      fontWeight: 700,
      fontSize: '0.85rem',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}
  >
    {label}
  </button>
);

export default MessagesPage;
