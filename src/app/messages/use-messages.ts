import { useState, useEffect, useRef } from 'react';
import { Message } from '../../types/message';
import { Contact } from '../../types/contact';
import { Connection } from '../../types/connection';
import { 
  createMessage, 
  getMessages, 
  updateMessageStatus, 
  deleteMessage 
} from '../../services/message-service';
import { getContacts } from '../../services/contact-service';
import { getConnections } from '../../services/connection-service';
import { sendEvoText } from '../../services/evolution-service';
import { Timestamp } from 'firebase/firestore';

export const useMessages = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'sent'>('all');
  
  // Rastreador para evitar duplicidade de agendamentos em memória
  const scheduledTimeouts = useRef<Set<string>>(new Set());
  
  // Selection
  const [selectedConnectionId, setSelectedConnectionId] = useState('');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [messageText, setMessageText] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const fetchData = async () => {
    try {
      const [msgData, contactData, connData] = await Promise.all([
        getMessages(),
        getContacts(),
        getConnections()
      ]);
      setMessages(msgData);
      setContacts(contactData);
      const activeConns = connData.filter(c => c.status === 'open');
      setConnections(activeConns);
      if (activeConns.length > 0 && !selectedConnectionId) {
        setSelectedConnectionId(activeConns[0].id!);
      }

      // Configurar Timeouts para mensagens agendadas pendentes
      msgData.forEach(msg => {
        if (msg.status === 'scheduled' && msg.scheduledAt && !scheduledTimeouts.current.has(msg.id!)) {
          const scheduledTimeMillis = msg.scheduledAt.seconds ? msg.scheduledAt.seconds * 1000 : new Date(msg.scheduledAt).getTime();
          const delay = scheduledTimeMillis - Date.now();
          
          if (delay > 0) {
            scheduledTimeouts.current.add(msg.id!);
            console.log(`Programando mensagem ${msg.id} para daqui a ${Math.round(delay/1000)}s`);
            setTimeout(() => {
              triggerRealSend(msg);
              scheduledTimeouts.current.delete(msg.id!);
            }, delay);
          }
        }
      });
    } catch (error) {
      console.error("Erro ao buscar dados de mensagens:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const triggerRealSend = async (msg: Message) => {
    const conn = connections.find(c => c.id === msg.connectionId) || (await getConnections()).find(c => c.id === msg.connectionId);
    if (!conn) return;

    console.log(`🚀 Executando agendamento: ${msg.id}`);
    
    for (const contactId of msg.contactIds) {
      const contact = contacts.find(c => c.id === contactId) || (await getContacts()).find(c => c.id === contactId);
      if (contact) {
        let cleanPhone = contact.phone.replace(/\D/g, '');
        if (cleanPhone.length > 0 && !cleanPhone.startsWith('55')) {
          cleanPhone = '55' + cleanPhone;
        }
        
        try {
          await sendEvoText(conn.instanceName, cleanPhone, msg.text);
          await new Promise(resolve => setTimeout(resolve, 3000));
        } catch (e) {
          console.error("Erro no disparo agendado:", e);
        }
      }
    }
    
    await updateMessageStatus(msg.id!, 'sent');
    setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: 'sent' } : m));
  };


  const handleSend = async () => {
    if (!messageText.trim() || selectedContactIds.length === 0 || !selectedConnectionId) return;
    
    let status: 'scheduled' | 'sent' = 'sent';
    let scheduledAt = Timestamp.now();

    if (scheduledDate && scheduledTime) {
      const date = new Date(`${scheduledDate}T${scheduledTime}`);
      if (date > new Date()) {
        status = 'scheduled';
        scheduledAt = Timestamp.fromDate(date);
      }
    }

    try {
      // 1. Criar no banco
      const messageData = {
        connectionId: selectedConnectionId,
        text: messageText,
        contactIds: selectedContactIds,
        status,
        scheduledAt
      };
      
      const docRef = await createMessage(messageData);
      const newMessage = { id: docRef.id, ...messageData } as Message;
      console.log("Mensagem registrada no Firestore.");

      // 2. Disparar ou Agendar
      if (status === 'sent') {
        triggerRealSend(newMessage);
      } else if (status === 'scheduled') {
        const delay = scheduledAt.toDate().getTime() - Date.now();
        console.log(`Agendamento criado para daqui a ${Math.round(delay/1000)}s`);
        
        scheduledTimeouts.current.add(docRef.id);
        setTimeout(() => {
          triggerRealSend(newMessage);
          scheduledTimeouts.current.delete(docRef.id);
        }, delay);
      }

      setMessageText('');
      setSelectedContactIds([]);
      setScheduledDate('');
      setScheduledTime('');
      fetchData();
    } catch (error) {
      console.error("Erro ao processar envio:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Excluir mensagem?')) return;
    try {
      await deleteMessage(id);
      fetchData();
    } catch (error) {
      console.error("Erro ao deletar mensagem:", error);
    }
  };

  const toggleContactSelection = (id: string) => {
    setSelectedContactIds(prev => 
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  const filteredMessages = messages.filter(m => {
    if (filter === 'all') return true;
    return m.status === filter;
  });

  return {
    messages: filteredMessages,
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
  };
};
