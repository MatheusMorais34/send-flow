export type MessageStatus = 'scheduled' | 'sent';

export interface Message {
  id?: string;
  connectionId: string; // ID da conexão usada para enviar
  text: string;
  contactIds: string[];
  destinatariosCount?: number;
  scheduledAt: any; // Firestore Timestamp
  status: MessageStatus;
  createdAt?: any;
}
