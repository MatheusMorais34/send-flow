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
import { Connection } from "../types/connection";
import { createEvoInstance, deleteEvoInstance } from "./evolution-service";
import { where } from "firebase/firestore";

const COLLECTION_NAME = "conexoes";

export const createConnection = async (data: Partial<Connection>) => {
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("Usuário não autenticado");

  // 1. Gerar um nome de instância único e limpo
  const instanceName = data.instanceName || data.name
    ?.toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, "") 
    .replace(/[^a-z0-9]/g, '') 
    || `inst${Date.now()}`;
  
  try {
    console.log("Iniciando createConnection para:", instanceName);
    // 2. Criar instância na Evolution API
    const evoResponse = await createEvoInstance(instanceName);
    
    // 3. Salvar no Firestore
    const cleanedData = removeUndefinedFields({
      nome: data.name,
      nomeInstancia: instanceName,
      tokenInstancia: evoResponse.hash?.apikey || '',
      status: 'connecting',
      usuarioId: userId,
      criadoEm: serverTimestamp()
    });
    
    const docRef = await addDoc(collection(db, COLLECTION_NAME), cleanedData);
    return docRef;
  } catch (error) {
    console.error("ERRO CRÍTICO no connection-service:", error);
    throw error;
  }
};

export const getConnections = async (): Promise<Connection[]> => {
  const userId = auth.currentUser?.uid;
  if (!userId) return [];

  const q = query(
    collection(db, COLLECTION_NAME), 
    where("usuarioId", "==", userId)
  );
  const querySnapshot = await getDocs(q);
  const connections = querySnapshot.docs.map(doc => ({
    id: doc.id,
    name: doc.data().nome,
    instanceName: doc.data().nomeInstancia,
    status: doc.data().status,
    qrcode: doc.data().qrCode || '',
    token: doc.data().tokenInstancia,
    number: doc.data().numero,
    createdAt: doc.data().criadoEm
  }));

  // Ordenar em memória para evitar erro de índice composto
  return connections.sort((a, b) => {
    const timeA = a.createdAt?.seconds || 0;
    const timeB = b.createdAt?.seconds || 0;
    return timeB - timeA;
  });
};

export const updateConnectionData = async (id: string, data: Partial<Connection>) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const cleanedData = removeUndefinedFields({
    nome: data.name,
    qrCode: data.qrcode,
    status: data.status,
    numero: data.number
  });
  return updateDoc(docRef, cleanedData);
};

export const deleteConnection = async (id: string, instanceName?: string) => {
  if (instanceName) {
    try {
      await deleteEvoInstance(instanceName);
    } catch (error) {
      console.warn("Não foi possível deletar a instância na Evolution:", error);
    }
  }
  
  const docRef = doc(db, COLLECTION_NAME, id);
  return deleteDoc(docRef);
};
