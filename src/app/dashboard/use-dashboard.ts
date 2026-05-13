import { useState, useEffect } from 'react';
import { getConnections } from '../../services/connection-service';
import { getContacts } from '../../services/contact-service';
import { getMessages } from '../../services/message-service';

export const useDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeConnections: '0',
    totalContacts: '0',
    totalMessages: '0',
    uptime: '99.9%'
  });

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

      setStats({
        activeConnections: activeConns.toLocaleString(),
        totalContacts: totalContacts.toLocaleString(),
        totalMessages: sentMsgs.toLocaleString(),
        uptime: '99.9%'
      });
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
