import axios from 'axios';

// Usamos o proxy configurado no vite.config.ts para evitar erros de CORS no navegador
const EVO_HOST = 'http://77.37.69.146:8080'; 
const EVO_TOKEN = '429683C4C977415CAAFCCE10F7D57E11';

const api = axios.create({
  baseURL: EVO_HOST,
  headers: {
    apikey: EVO_TOKEN,
  },
});

export const createEvoInstance = async (instanceName: string) => {
  console.log("🚀 [Evolution] Tentando criar instância:", instanceName);
  
  try {
    const response = await api.post('/instance/create', {
      instanceName,
      qrcode: true,
      integration: 'WHATSAPP-BAILEYS'
    });
    console.log("✅ [Evolution] Sucesso:", response.data);
    return response.data;
  } catch (error: any) {
    const errorDetail = error.response?.data || error.message;
    console.error("❌ [Evolution] ERRO 400 ou superior:");
    console.error("Conteúdo do erro:", JSON.stringify(errorDetail, null, 2));
    throw error;
  }
};

export const getEvoQRCode = async (instanceName: string) => {
  const response = await api.get(`/instance/connect/${instanceName}`);
  return response.data;
};

export const getEvoStatus = async (instanceName: string) => {
  const response = await api.get(`/instance/connectionState/${instanceName}`);
  return response.data;
};

export const sendEvoText = async (instanceName: string, number: string, text: string) => {
  // O número deve estar no formato 5511999999999
  const response = await api.post(`/message/sendText/${instanceName}`, {
    number,
    text,
    delay: 1200,
    linkPreview: true,
  });
  return response.data;
};

export const deleteEvoInstance = async (instanceName: string) => {
  const response = await api.delete(`/instance/delete/${instanceName}`);
  return response.data;
};

export const logoutEvoInstance = async (instanceName: string) => {
  const response = await api.delete(`/instance/logout/${instanceName}`);
  return response.data;
};
