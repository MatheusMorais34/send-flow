export const formatStatusColor = (status: string) => {
  switch (status) {
    case 'SUCESSO':
      return { bg: '#E8F5E9', color: '#2E7D32' };
    case 'PROCESSANDO':
      return { bg: '#E3F2FD', color: '#1565C0' };
    case 'AVISO':
      return { bg: '#FFF3E0', color: '#E65100' };
    default:
      return { bg: '#F5F5F5', color: '#616161' };
  }
};

export const getTrendColor = (trend: string) => {
  switch (trend) {
    case 'up': return '#10B981';
    case 'down': return '#EF4444';
    default: return '#64748B';
  }
};
