import axios from "axios";

// URL base da API .NET rodando localmente.
// Pode ser sobrescrita criando um arquivo .env com VITE_API_BASE_URL=...
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5235/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
