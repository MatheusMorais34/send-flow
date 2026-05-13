export interface Connection {
  id?: string;
  name: string;
  instanceName: string;
  instanceToken?: string;
  status: 'open' | 'close' | 'connecting';
  qrcode?: string;
  number?: string;
  createdAt?: any;
}
