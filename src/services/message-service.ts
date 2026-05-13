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
import { Message } from "../types/message";
import { where } from "firebase/firestore";

const COLLECTION_NAME = "mensagens";

export const createMessage = async (data: Message) => {
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("Usuário não autenticado");

  const cleanedData = removeUndefinedFields({
    conexaoId: data.connectionId,
    texto: data.text,
    contatosIds: data.contactIds,
    agendadoPara: data.scheduledAt,
    status: data.status,
    usuarioId: userId,
    criadoEm: serverTimestamp()
  });
  return addDoc(collection(db, COLLECTION_NAME), cleanedData);
};

export const getMessages = async (): Promise<Message[]> => {
  const userId = auth.currentUser?.uid;
  if (!userId) return [];

  const q = query(
    collection(db, COLLECTION_NAME), 
    where("usuarioId", "==", userId)
  );
  const querySnapshot = await getDocs(q);
  const messages = querySnapshot.docs.map(doc => ({
    id: doc.id,
    connectionId: doc.data().conexaoId,
    text: doc.data().texto,
    contactIds: doc.data().contatosIds,
    scheduledAt: doc.data().agendadoPara,
    status: doc.data().status,
    createdAt: doc.data().criadoEm
  }));

  // Ordenar em memória
  return messages.sort((a, b) => {
    const timeA = a.createdAt?.seconds || 0;
    const timeB = b.createdAt?.seconds || 0;
    return timeB - timeA;
  });
};

export const updateMessageStatus = async (id: string, status: 'scheduled' | 'sent') => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return updateDoc(docRef, { status });
};

export const deleteMessage = async (id: string) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return deleteDoc(docRef);
};
