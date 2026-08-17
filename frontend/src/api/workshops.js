import { apiClient } from "./client";

export async function listarWorkshops() {
  const { data } = await apiClient.get("/Workshops");
  return data;
}

export async function buscarWorkshop(id) {
  const { data } = await apiClient.get(`/Workshops/${id}`);
  return data;
}

export async function registrarPresenca(workshopId, colaboradorId) {
  const { data } = await apiClient.post(`/Workshops/${workshopId}/colaboradores`, {
    colaboradorId,
  });
  return data;
}

export async function removerPresenca(workshopId, colaboradorId) {
  await apiClient.delete(`/Workshops/${workshopId}/colaboradores/${colaboradorId}`);
}

export async function criarWorkshop(payload) {
  const { data } = await apiClient.post(`/Workshops`, payload);
  return data;
}

export async function removerWorkshop(id) {
  await apiClient.delete(`/Workshops/${id}`);
}
