import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api';

interface Notification {
  id: string;
  type: 'emprunt' | 'retour';
  message: string;
  timestamp: Date;
  read: boolean;
  data?: any;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Charger les notifications initiales
  useEffect(() => {
    loadRecentActivities();
    
    // Polling pour vérifier les nouvelles activités toutes les 30 secondes
    const interval = setInterval(loadRecentActivities, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const loadRecentActivities = async () => {
    try {
      const response = await api.get('/activites-recentes');
      const activities = response.data;
      
      // Convertir les activités en notifications
      const newNotifications: Notification[] = activities.map((activity: any) => ({
        id: `${activity.type}-${activity.id || Date.now()}-${Math.random()}`,
        type: activity.type === 'emprunt' ? 'emprunt' : 'retour',
        message: activity.description,
        timestamp: new Date(activity.date),
        read: false,
        data: activity
      }));

      // Mettre à jour seulement si il y a de nouvelles notifications
      setNotifications(prev => {
        const existingIds = new Set(prev.map(n => n.data?.description));
        const reallyNew = newNotifications.filter(n => !existingIds.has(n.data?.description));
        
        if (reallyNew.length > 0) {
          return [...reallyNew, ...prev].slice(0, 50); // Garder seulement les 50 dernières
        }
        return prev;
      });
    } catch (error) {
      console.error('Erreur lors du chargement des activités:', error);
    }
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      read: false,
    };

    setNotifications(prev => [newNotification, ...prev].slice(0, 50));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};