import { useState, useEffect } from 'react';
import { Contact } from '../../types/contact';
import { 
  createContact, 
  getContacts, 
  updateContact, 
  deleteContact 
} from '../../services/contact-service';

export const useContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });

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

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.phone.trim()) return;
    try {
      if (editingContact) {
        await updateContact(editingContact.id!, { 
          name: formData.name, 
          phone: formData.phone 
        });
      } else {
        await createContact({ 
          name: formData.name, 
          phone: formData.phone 
        });
      }
      resetForm();
      fetchContacts();
    } catch (error) {
      console.error("Failed to save contact", error);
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

  const resetForm = () => {
    setFormData({ name: '', phone: '' });
    setIsAddingContact(false);
    setEditingContact(null);
  };

  const startEdit = (contact: Contact) => {
    setEditingContact(contact);
    setFormData({ name: contact.name, phone: contact.phone });
    setIsAddingContact(true);
  };

  return {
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
  };
};
