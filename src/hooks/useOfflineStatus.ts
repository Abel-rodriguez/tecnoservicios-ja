import { useState, useEffect } from 'react';

export interface OfflineStatus {
  isOnline: boolean;
  isOffline: boolean;
  wasOffline: boolean;
  effectiveType: string | null;
  downlink: number | null;
}

export const useOfflineStatus = () => {
  const [status, setStatus] = useState<OfflineStatus>({
    isOnline: navigator.onLine,
    isOffline: !navigator.onLine,
    wasOffline: false,
    effectiveType: null,
    downlink: null,
  });

  useEffect(() => {
    let wasOfflineTimeout: NodeJS.Timeout;
    
    const updateOnlineStatus = () => {
      const isOnline = navigator.onLine;
      
      setStatus((prev) => {
        const becameOnline = prev.isOffline && isOnline;
        
        // Limpiar timeout anterior si existe
        if (wasOfflineTimeout) {
          clearTimeout(wasOfflineTimeout);
        }
        
        // Si pasó de offline a online, marcar wasOffline temporalmente
        if (becameOnline) {
          wasOfflineTimeout = setTimeout(() => {
            setStatus((s) => ({ ...s, wasOffline: false }));
          }, 2000);
        }
        
        return {
          ...prev,
          isOnline,
          isOffline: !isOnline,
          wasOffline: becameOnline,
        };
      });
    };

    const updateConnectionInfo = () => {
      const connection = (navigator as any).connection || 
                        (navigator as any).mozConnection || 
                        (navigator as any).webkitConnection;
      
      if (connection) {
        setStatus((prev) => ({
          ...prev,
          effectiveType: connection.effectiveType || null,
          downlink: connection.downlink || null,
        }));
      }
    };

    // Event listeners
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    const connection = (navigator as any).connection || 
                      (navigator as any).mozConnection || 
                      (navigator as any).webkitConnection;
    
    if (connection) {
      connection.addEventListener('change', updateConnectionInfo);
    }

    // Initial check
    updateOnlineStatus();
    updateConnectionInfo();

    return () => {
      if (wasOfflineTimeout) {
        clearTimeout(wasOfflineTimeout);
      }
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
      
      if (connection) {
        connection.removeEventListener('change', updateConnectionInfo);
      }
    };
  }, []);

  return status;
};
