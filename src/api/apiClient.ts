
import axios from 'axios';
import { toast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

console.log('🔗 API_URL configured as:', API_URL);

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('🚀 Making request to:', config.baseURL + config.url);
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ Response received:', response.status, 'from', response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Response interceptor error:', error);
    
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userName');
      
      if (window.location.pathname !== '/auth') {
        toast.error('Su sesión ha expirado. Por favor inicie sesión nuevamente.');
        window.location.href = '/auth';
      }
    } 
    else if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      console.warn('🔌 Network error detected - backend may not be running');
    }
    else if (error.response && error.response.data && error.response.data.detail) {
      toast.error(`Error: ${error.response.data.detail}`);
    } 
    else if (error.code === 'ECONNABORTED') {
      toast.error('La solicitud tardó demasiado tiempo. Intente nuevamente.');
    }
    
    return Promise.reject(error);
  }
);
const createCrudApi = (basePath: string) => {
  return {
    getAll: async (params?: any) => {
      try {
        console.log(`📡 Fetching all from ${basePath}`, params);
        const response = await apiClient.get(basePath, { params });
        console.log(`✅ Response from ${basePath}:`, response.data?.length || 'data received');
        return response.data;
      } catch (error) {
        console.error(`❌ Error fetching from ${basePath}:`, error);
        throw error;
      }
    },
    
    getById: async (id: number) => {
      try {
        console.log(`📡 Fetching ${basePath}/${id}`);
        const response = await apiClient.get(`${basePath}/${id}`);
        console.log(`✅ Response from ${basePath}/${id}:`, 'data received');
        return response.data;
      } catch (error) {
        console.error(`❌ Error fetching ${basePath}/${id}:`, error);
        throw error;
      }
    },
    
    create: async (data: any) => {
      try {
        console.log(`📡 Creating in ${basePath}:`, data);
        const response = await apiClient.post(basePath, data);
        console.log(`✅ Created in ${basePath}:`, 'success');
        return response.data;
      } catch (error) {
        console.error(`❌ Error creating in ${basePath}:`, error);
        throw error;
      }
    },
    
    update: async (id: number, data: any) => {
      try {
        console.log(`📡 Updating ${basePath}/${id}:`, data);
        const response = await apiClient.put(`${basePath}/${id}`, data);
        console.log(`✅ Updated ${basePath}/${id}:`, 'success');
        return response.data;
      } catch (error) {
        console.error(`❌ Error updating ${basePath}/${id}:`, error);
        throw error;
      }
    },
    
    delete: async (id: number) => {
      try {
        console.log(`📡 Deleting ${basePath}/${id}`);
        await apiClient.delete(`${basePath}/${id}`);
        console.log(`✅ Deleted ${basePath}/${id}`);
        return true;
      } catch (error) {
        console.error(`❌ Error deleting ${basePath}/${id}:`, error);
        throw error;
      }
    }
  };
};

export const authApi = {
  login: async (username: string, password: string) => {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await apiClient.post('/auth/token', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  },
  
  getProfile: async () => {
    const response = await apiClient.get('/usuarios/me');
    return response.data;
  },
  
  isAuthenticated: () => {
    return localStorage.getItem('accessToken') !== null;
  },
  
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
  },
  
  getRole: () => {
    return localStorage.getItem('userRole') || '';
  },
  
  getUserName: () => {
    return localStorage.getItem('userName') || '';
  }
};

export const usuariosApi = {
  ...createCrudApi('/usuarios'),
  
  changePassword: async (passwordData: { password_actual: string, password_nueva: string }) => {
    const response = await apiClient.post('/usuarios/cambiar-password', passwordData);
    return response.data;
  }
};

export const configuracionApi = {
  get: async () => {
    const response = await apiClient.get('/configuracion');
    return response.data;
  },
  
  update: async (config: any) => {
    const response = await apiClient.put('/configuracion', config);
    return response.data;
  }
};

export const clientesApi = createCrudApi('/clientes');

export const electrodomesticosApi = {
  ...createCrudApi('/electrodomesticos'),
  
  getAll: async (clienteId?: number) => {
    const url = clienteId ? `/electrodomesticos?cliente_id=${clienteId}` : '/electrodomesticos';
    const response = await apiClient.get(url);
    return response.data;
  }
};

export const reparacionesApi = {
  ...createCrudApi('/reparaciones'),
  
  getAll: async (clienteId?: number) => {
    const url = clienteId ? `/reparaciones?cliente_id=${clienteId}` : '/reparaciones';
    const response = await apiClient.get(url);
    return response.data;
  },
  
  updateEstado: async (repId: number, estRepId: number) => {
    const response = await apiClient.post(`/reparaciones/${repId}/estado`, { est_rep_id: estRepId });
    return response.data;
  }
};

export const ticketsApi = {
  getAll: async () => {
    console.log('🎫 Getting all tickets...');
    const response = await apiClient.get('/tickets');
    console.log('✅ Tickets loaded:', response.data?.length || 0);
    return response.data;
  },
  
  getById: async (id: number) => {
    console.log('🎫 Getting ticket by ID:', id);
    const response = await apiClient.get(`/tickets/${id}`);
    return response.data;
  },
  
  getComplete: async (id: number) => {
    console.log('🔍 Getting complete ticket data for ID:', id);
    const response = await apiClient.get(`/tickets/${id}/complete`);
    return response.data;
  },
  
  create: async (ticketData: any) => {
    console.log('🎫 Creating new ticket:', ticketData);
    const response = await apiClient.post('/tickets', ticketData);
    console.log('✅ Ticket created successfully');
    return response.data;
  },
  
  update: async (id: number, ticketData: any) => {
    console.log('🎫 Updating ticket:', id);
    const response = await apiClient.put(`/tickets/${id}`, ticketData);
    console.log('✅ Ticket updated successfully');
    return response.data;
  },
  
  delete: async (id: number) => {
    console.log('🗑️ Deleting ticket:', id);
    const response = await apiClient.delete(`/tickets/${id}`);
    console.log('✅ Ticket deleted successfully');
    return response.data;
  }
};

export const entregasApi = {
  getAll: async () => {
    console.log('📦 Getting all deliveries...');
    const tickets = await ticketsApi.getAll();
    const deliveries = tickets.filter((ticket: any) => ticket.reparacion?.rep_fecha_fin);
    console.log('✅ Deliveries loaded:', deliveries.length);
    return deliveries;
  },
  
  create: async (entregaData: any) => {
    console.log('📦 Registering new delivery:', entregaData);
    const response = await ticketsApi.update(entregaData.ticketId, {
      tic_note: `${entregaData.tic_note || ''}\n[ENTREGADO] ${new Date().toLocaleString()}`
    });
    console.log('✅ Delivery registered successfully');
    return response;
  }
};

export const estadosApi = createCrudApi('/estados');
export const temasApi = createCrudApi('/temas');
export const paletasApi = createCrudApi('/paletas');
export const idiomasApi = createCrudApi('/idiomas');

export const preferenciasApi = {
  get: async () => {
    const response = await apiClient.get('/preferencias');
    return response.data;
  },
  
  update: async (data: any) => {
    const response = await apiClient.put('/preferencias', data);
    return response.data;
  }
};

export default apiClient;
