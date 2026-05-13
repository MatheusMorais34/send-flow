import { useState, useEffect } from 'react';
import { Connection } from '../../types/connection';
import { 
  createConnection, 
  getConnections, 
  deleteConnection,
  updateConnectionData 
} from '../../services/connection-service';
import { getEvoQRCode, getEvoStatus } from '../../services/evolution-service';

export const useConnections = () => {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingConnection, setIsAddingConnection] = useState(false);
  const [newConnectionName, setNewConnectionName] = useState('');
  const [selectedConnection, setSelectedConnection] = useState<Connection | null>(null);

  const fetchConnections = async () => {
    try {
      const data = await getConnections();
      setConnections(data);
    } catch (error) {
      console.error("Erro ao buscar conexões:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  // Monitorar status e QR Code para conexões não abertas
  useEffect(() => {
    const interval = setInterval(async () => {
      const pendingConnections = connections.filter(c => c.status !== 'open');
      if (pendingConnections.length === 0) return;

      for (const conn of pendingConnections) {
        try {
          const statusData = await getEvoStatus(conn.instanceName);
          const newStatus = statusData.instance.state === 'open' ? 'open' : 'connecting';
          
          let qrcode = '';
          if (newStatus !== 'open') {
            try {
              const qrData = await getEvoQRCode(conn.instanceName);
              qrcode = qrData.base64 || qrData.code || qrData.qrcode || '';
            } catch (e) {
              console.warn("Instância ainda não gerou QR Code");
            }
          }

          if (newStatus !== conn.status || (qrcode && qrcode !== conn.qrcode)) {
            // Atualizar estado local imediatamente para feedback instantâneo
            setConnections(prev => prev.map(c => 
              c.id === conn.id ? { ...c, status: newStatus as any, qrcode: qrcode || c.qrcode } : c
            ));

            await updateConnectionData(conn.id!, { 
              status: newStatus as any, 
              qrcode: qrcode || conn.qrcode,
              number: statusData.instance.owner?.split('@')[0] || conn.number
            });
          }
        } catch (error) {
          console.error(`Erro ao monitorar instância ${conn.instanceName}:`, error);
        }
      }
    }, 15000); // A cada 15 segundos

    return () => clearInterval(interval);
  }, [connections]);

  const handleCreate = async () => {
    if (!newConnectionName.trim()) return;
    try {
      await createConnection({ name: newConnectionName });
      setNewConnectionName('');
      setIsAddingConnection(false);
      fetchConnections();
    } catch (error) {
      console.error("Erro ao criar conexão:", error);
    }
  };

  const handleDelete = async (id: string, instanceName: string) => {
    if (!window.confirm('Deseja realmente excluir esta conexão?')) return;
    try {
      await deleteConnection(id, instanceName);
      fetchConnections();
    } catch (error) {
      console.error("Erro ao deletar conexão:", error);
    }
  };

  const stats = [
    { label: 'Canais Ativos', value: connections.filter(c => c.status === 'open').length.toString() },
    { label: 'Sincronização', value: connections.length > 0 ? 'Ativa' : 'Inativa' },
    { label: 'Instâncias', value: connections.length.toString() },
    { label: 'Latência API', value: '28ms' },
  ];

  const refreshStatus = async (conn: Connection) => {
    try {
      // 1. Limpar o QR Code anterior da tela para dar feedback visual
      setConnections(prev => prev.map(c => 
        c.id === conn.id ? { ...c, qrcode: '' } : c
      ));

      const statusData = await getEvoStatus(conn.instanceName);
      const newStatus = statusData.instance.state === 'open' ? 'open' : 'connecting';
      
      let qrcode = '';
      if (newStatus !== 'open') {
        try {
          const qrData = await getEvoQRCode(conn.instanceName);
          // Evolution pode retornar em diferentes campos dependendo da versão
          qrcode = qrData.base64 || qrData.code || qrData.qrcode || '';
        } catch (e) {
          console.warn("Instância ainda não gerou QR Code");
        }
      }

      // 2. Atualizar estado local com o novo código
      setConnections(prev => prev.map(c => 
        c.id === conn.id ? { ...c, status: newStatus as any, qrcode: qrcode || c.qrcode } : c
      ));

      await updateConnectionData(conn.id!, { 
        status: newStatus as any, 
        qrcode: qrcode || conn.qrcode,
        number: statusData.instance.owner?.split('@')[0] || conn.number
      });
    } catch (error) {
      console.error("Erro ao sincronizar manualmente:", error);
    }
  };

  return {
    stats,
    connections,
    loading,
    isAddingConnection,
    setIsAddingConnection,
    newConnectionName,
    setNewConnectionName,
    selectedConnection,
    setSelectedConnection,
    handleCreate,
    handleDelete,
    fetchConnections,
    refreshStatus
  };
};
