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
  ChevronRight, 
  Zap,
  Trash2,
  Edit2,
  X,
  Phone,
  User as UserIcon,
  LogOut
} from 'lucide-react';
import { useContacts } from './use-contacts';
import { logout } from '../../services/auth-service';
import { formatPhone } from './utils';

const ContactsPage: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => {
  const { 
    contacts, 
    loading,
    isAddingContact, 
    setIsAddingContact,
    formData,
    setFormData,
    handleSave,
    handleDelete,
    startEdit,
    resetForm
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
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>AR</div>
          </div>
        </header>

        <div style={{ padding: '2rem 3rem', animation: 'fadeIn 0.5s ease-out', flex: 1 }}>
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Contatos</h1>
              <p style={{ color: 'var(--tertiary)', fontSize: '1rem' }}>Gerencie sua base de contatos para comunicações estratégicas.</p>
            </div>
            <button 
              className="primary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1.5rem', fontWeight: 600 }}
              onClick={() => setIsAddingContact(true)}
            >
              <Plus size={20} /> Novo Contato
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--tertiary)' }}>Carregando contatos...</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {contacts.map((contact) => (
                <div key={contact.id} className="card" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--neutral)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', border: '1px solid var(--border-subtle)' }}>
                        <UserIcon size={24} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>{contact.name}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--tertiary)', fontSize: '0.85rem', fontWeight: 500, marginTop: '4px' }}>
                          <Phone size={14} /> {formatPhone(contact.phone)}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      <button onClick={() => startEdit(contact)} style={{ background: 'none', border: 'none', color: 'var(--tertiary)', cursor: 'pointer', padding: '4px' }}>
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => handleDelete(contact.id!)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {contacts.length === 0 && (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--tertiary)', border: '2px dashed var(--border-subtle)', borderRadius: '16px' }}>
                  Nenhum contato encontrado. Comece adicionando um!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal */}
        {isAddingContact && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(4px)' }}>
            <div className="card" style={{ width: '450px', padding: '2.5rem', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{formData.name ? 'Editar Contato' : 'Novo Contato'}</h2>
                <X size={24} style={{ cursor: 'pointer', color: 'var(--tertiary)' }} onClick={resetForm} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '0.5rem' }}>NOME COMPLETO</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: João Silva"
                    style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-subtle)', outline: 'none', background: '#f8fafc' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '0.5rem' }}>TELEFONE / WHATSAPP</label>
                  <input 
                    type="text" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ex: 11999999999"
                    style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-subtle)', outline: 'none', background: '#f8fafc' }} 
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', background: 'white', fontWeight: 700, cursor: 'pointer' }} onClick={resetForm}>Cancelar</button>
                <button className="primary" style={{ flex: 1, padding: '1rem', borderRadius: '12px', fontWeight: 700 }} onClick={handleSave}>Salvar Contato</button>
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

export default ContactsPage;
