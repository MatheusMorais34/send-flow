import { useState, useEffect } from 'react';
import { getConnections } from '../../services/connection-service';
import { getContacts } from '../../services/contact-service';
import { getMessages } from '../../services/message-service';

export const useDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([
    { label: 'Conexões Ativas', value: '0', change: '...', trend: 'stable' },
    { label: 'Total de Contatos', value: '0', change: '...', trend: 'stable' },
    { label: 'Mensagens Enviadas', value: '0', change: '...', trend: 'stable' },
    { label: 'Uptime do Sistema', value: '99.9%', change: 'Estável', trend: 'stable' },
  ]);

  const fetchStats = async () => {
    try {
      const [conns, contacts, msgs] = await Promise.all([
        getConnections(),
        getContacts(),
        getMessages()
      ]);
      
      const activeConns = conns.filter(c => c.status === 'open').length;
      const totalContacts = contacts.length;
      const sentMsgs = msgs.filter(m => m.status === 'sent').length;

      setStats([
        { label: 'Conexões Ativas', value: activeConns.toLocaleString(), change: 'Tempo Real', trend: 'stable' },
        { label: 'Total de Contatos', value: totalContacts.toLocaleString(), change: 'Total', trend: 'stable' },
        { label: 'Mensagens Enviadas', value: sentMsgs.toLocaleString(), change: 'Histórico', trend: 'stable' },
        { label: 'Uptime do Sistema', value: '99.9%', change: 'Estável', trend: 'stable' },
      ]);
    } catch (error) {
      console.error("Erro ao buscar estatísticas do dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const recentActivity = [
    { id: 1, user: 'Sistema', action: 'Monitoramento de conexões ativo', status: 'SUCESSO', time: 'Agora', ref: '#SYS-001', initial: 'S' },
    { id: 2, user: 'SaaS Core', action: 'Banco de dados sincronizado', status: 'SUCESSO', time: 'há 1 min', ref: '#DB-202', initial: 'SC' },
  ];

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    stats,
    recentActivity,
    loading,
    refreshData: fetchStats
  };
};
