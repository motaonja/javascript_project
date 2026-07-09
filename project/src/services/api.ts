import axios from 'axios';
import { toast } from 'react-toastify';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with a status code outside of 2xx range
      if (error.response.status === 401) {
        toast.error('Non autorisé. Veuillez vous reconnecter.');
      } else if (error.response.status === 404) {
        toast.error('Ressource non trouvée.');
      } else if (error.response.status === 500) {
        toast.error('Erreur serveur. Veuillez réessayer plus tard.');
      } else {
        // Handle other status codes
        const message = error.response.data?.error || 'Une erreur est survenue';
        toast.error(message);
      }
    } else if (error.request) {
      // The request was made but no response was received
      toast.error('Impossible de communiquer avec le serveur. Vérifiez votre connexion.');
    } else {
      // Something happened in setting up the request
      toast.error('Erreur lors de la configuration de la requête.');
    }

    return Promise.reject(error);
  }
);

export default api;