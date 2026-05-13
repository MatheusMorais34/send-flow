import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  serverTimestamp 
} from "firebase/firestore";
import { db, removeUndefinedFields, auth } from "./firebase";
import { Contact } from "../types/contact";
import { where } from "firebase/firestore";

const COLLECTION_NAME = "contatos";

export const createContact = async (data: Contact) => {
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("Usuário não autenticado");

  // Garantir o prefixo 55 e apenas números
  let cleanPhone = data.phone.replace(/\D/g, '');
  if (cleanPhone.length > 0 && !cleanPhone.startsWith('55')) {
    cleanPhone = '55' + cleanPhone;
  }

  const cleanedData = removeUndefinedFields({
    nome: data.name,
    telefone: cleanPhone,
    usuarioId: userId,
    criadoEm: serverTimestamp()
  });
  return addDoc(collection(db, COLLECTION_NAME), cleanedData);
};

export const getContacts = async (): Promise<Contact[]> => {
  const userId = auth.currentUser?.uid;
  if (!userId) return [];

  const q = query(
    collection(db, COLLECTION_NAME), 
    where("usuarioId", "==", userId)
  );
  const querySnapshot = await getDocs(q);
  const contacts = querySnapshot.docs.map(doc => ({
    id: doc.id,
    name: doc.data().nome,
    phone: doc.data().telefone,
    createdAt: doc.data().criadoEm
  }));

  // Ordenar em memória
  return contacts.sort((a, b) => {
    const timeA = a.createdAt?.seconds || 0;
    const timeB = b.createdAt?.seconds || 0;
    return timeB - timeA;
  });
};

export const updateContact = async (id: string, data: Partial<Contact>) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const cleanedData = removeUndefinedFields({
    nome: data.name,
    telefone: data.phone
  });
  return updateDoc(docRef, cleanedData);
};

export const deleteContact = async (id: string) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return deleteDoc(docRef);
};
