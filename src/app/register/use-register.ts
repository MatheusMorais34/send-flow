import { useState } from 'react';
import { register } from '../../services/auth-service';
import { createConnection } from '../../services/connection-service';

export const useRegister = (onSuccess: () => void) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const userCredential = await register(email, password);
      const user = userCredential.user;
      
      console.log("Usuário registrado com sucesso:", user.uid);
      
      // Criar nome único baseado no email (apenas letras e números)
      const userPrefix = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '');
      const uniqueName = `sf${userPrefix}${Math.floor(Math.random() * 1000)}`;
      
      console.log("Tentando criar instância na Evolution:", uniqueName);
      
      // Criar automaticamente uma conexão padrão do WhatsApp para o novo usuário
      await createConnection({ name: 'WhatsApp Principal', instanceName: uniqueName });
      
      console.log("Instância criada com sucesso no Firestore e Evolution");
      onSuccess();
    } catch (err: any) {
      console.error("Erro no processo de registro/conexão:", err);
      setError(err.message || 'Falha ao criar conta ou instância');
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    loading,
    error,
    handleRegister
  };
};
