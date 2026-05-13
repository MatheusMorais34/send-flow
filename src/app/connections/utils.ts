export const getStatusColor = (status: string) => {
  return status === 'Conectado' ? '#10B981' : '#EF4444';
};

export const getStatusBg = (status: string) => {
  return status === 'Conectado' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
};
