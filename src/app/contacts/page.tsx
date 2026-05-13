import React from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  Users, 
  MessageSquare, 
  Settings, 
  LifeBuoy, 
  Plus, 
  Search, 
  Bell, 
  Grid, 
  LogOut,
  Zap,
  Trash2,
  Filter,
  Download,
  Mail,
  Phone,
  Tag
} from 'lucide-react';
import { useContacts } from './use-contacts';
import { logout } from '../../services/auth-service';

const ContactsPage: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => {
  const {
    contacts,
    isAdding,
    setIsAdding,
    newName,
    setNewName,
    newPhone,
    setNewPhone,
    newEmail,
    setNewEmail,
    handleCreate,
    handleDelete
  } = useContacts();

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
            active={true} 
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
                placeholder="Buscar contatos..." 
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
              <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Meus Contatos</h1>
              <p style={{ color: 'var(--tertiary)', fontSize: '0.95rem' }}>Gerencie sua lista de leads e clientes de forma organizada.</p>
            </div>
            <button 
              className="primary" 
              onClick={() => setIsAdding(true)}
              style={{ 
                padding: '12px 24px', 
                borderRadius: '12px', 
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}
            >
              <Plus size={18} />
              Novo Contato
            </button>
          </div>

          {/* Filters Bar */}
          <div className="card" style={{ padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>
                <Users size={18} /> Todos ({contacts.length})
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--tertiary)', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>
                <Tag size={18} /> Segmentos
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button style={{ background: 'none', border: '1px solid var(--border-subtle)', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600 }}>
                <Filter size={16} /> Filtros
              </button>
              <button style={{ background: 'none', border: '1px solid var(--border-subtle)', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600 }}>
                <Download size={16} /> Exportar
              </button>
            </div>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', background: '#f8fafc', borderBottom: '1px solid var(--border-subtle)' }}>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase' }}>Contato</th>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase' }}>WhatsApp</th>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase' }}>E-mail</th>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {contacts.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ padding: '4rem', textAlign: 'center', color: 'var(--tertiary)' }}>Nenhum contato encontrado.</td>
                  </tr>
                ) : contacts.map((contact) => (
                  <tr key={contact.id} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'all 0.2s' }}>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                          {contact.name.charAt(0)}
                        </div>
                        <div style={{ fontWeight: 700 }}>{contact.name}</div>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', fontWeight: 500 }}>
                        <Phone size={14} style={{ color: 'var(--primary)' }} />
                        {contact.phone}
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', color: 'var(--tertiary)', fontWeight: 500 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Mail size={14} />
                        {contact.email || '---'}
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button style={{ background: 'none', border: 'none', color: 'var(--tertiary)', cursor: 'pointer', padding: '4px' }}>
                          <Settings size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(contact.id!)}
                          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for new contact */}
        {isAdding && (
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
            <div className="card" style={{ width: '450px', padding: '2.5rem', animation: 'fadeIn 0.3s ease-out' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Adicionar Contato</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--tertiary)' }}>Nome Completo</label>
                  <input 
                    type="text" 
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="João Silva"
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1.5px solid var(--border-subtle)', outline: 'none' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--tertiary)' }}>WhatsApp (DDI + DDD + Número)</label>
                  <input 
                    type="text" 
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="5511999999999"
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1.5px solid var(--border-subtle)', outline: 'none' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--tertiary)' }}>E-mail (Opcional)</label>
                  <input 
                    type="email" 
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="joao@exemplo.com"
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1.5px solid var(--border-subtle)', outline: 'none' }} 
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button 
                    onClick={() => setIsAdding(false)}
                    style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1.5px solid var(--border-subtle)', background: 'white', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Cancelar
                  </button>
                  <button 
                    className="primary" 
                    onClick={handleCreate}
                    style={{ flex: 1, padding: '12px', borderRadius: '10px', fontWeight: 700 }}
                  >
                    Salvar Contato
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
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

export default ContactsPage;
