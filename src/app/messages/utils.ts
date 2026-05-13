export const getAvatarColor = (initials: string) => {
  const colors: Record<string, string> = {
    'SC': '#0F172A',
    'MK': '#334155',
    'ET': '#64748B',
  };
  return colors[initials] || '#94A3B8';
};

export const formatMessageTime = (time: string) => {
  return time; // Simplificado para o exemplo
};
