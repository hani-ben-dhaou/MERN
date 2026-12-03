import axios from "axios";

// URL de l'API : surchargeable avec VITE_API_URL dans client/.env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

export const getErrorMessage = (error) => {
  if (error?.code === "ERR_NETWORK") {
    return "Impossible de contacter le serveur. Vérifiez que le backend est lancé.";
  }
  return error?.response?.data?.message || error?.message || "Une erreur est survenue";
};

export default api;
