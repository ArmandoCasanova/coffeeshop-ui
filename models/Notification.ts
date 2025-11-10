export type ServerNotification = {
  notificationId: string;
  userId?: string | null;
  type: 'payment_successful' | 'payment_failed' | 'promotion' | 'points';
  subtype?: string | null;
  title: string;
  body?: string | null;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
  expiresAt?: string | null;
};

export type UINotification = {
  id: string;
  type: 'promotion' | 'success' | 'error' | 'points';
  title: string;
  message: string;
  timeAgo: string;
  isRead: boolean;
  raw?: ServerNotification;
};

export const mapServerToUi = (s: ServerNotification): UINotification => {
  const mapType = (t: ServerNotification['type']): UINotification['type'] => {
    switch (t) {
      case 'payment_successful':
        return 'success';
      case 'payment_failed':
        return 'error';
      case 'promotion':
        return 'promotion';
      case 'points':
        return 'points';
      default:
        return 'promotion';
    }
  };

  const timeAgo = (iso?: string) => {
    if (!iso) return '';
    const diff = Date.now() - new Date(iso).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'justo ahora';
    if (minutes < 60) return `Hace ${minutes} ${minutes === 1 ? 'min' : 'mins'}`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `Hace ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    const days = Math.floor(hours / 24);
    return `Hace ${days} ${days === 1 ? 'día' : 'días'}`;
  };

  return {
    id: s.notificationId,
    type: mapType(s.type),
    title: s.title,
    message: s.body || '',
    timeAgo: timeAgo(s.createdAt),
    isRead: !!s.isRead,
    raw: s,
  };
};
