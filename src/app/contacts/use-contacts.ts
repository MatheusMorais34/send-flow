import { useState, useEffect } from 'react';
import { Contact } from '../../types/contact';
import { 
  createContact, 
  getContacts, 
  deleteContact 
} from '../../services/contact-service';

export const useContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');

  const fetchContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      console.error("Failed to fetch contacts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleCreate = async () => {
    if (!newName.trim() || !newPhone.trim()) return;
    try {
      await createContact({ 
        name: newName, 
        phone: newPhone,
        email: newEmail
      });
      setNewName('');
      setNewPhone('');
      setNewEmail('');
      setIsAdding(false);
      fetchContacts();
    } catch (error) {
      console.error("Failed to create contact", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Deseja excluir este contato?')) return;
    try {
      await deleteContact(id);
      fetchContacts();
    } catch (error) {
      console.error("Failed to delete contact", error);
    }
  };

  return {
    contacts,
    loading,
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
  };
};
