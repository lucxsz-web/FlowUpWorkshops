import { apiClient } from "./client";

export async function listarColaboradores() {
  const { data } = await apiClient.get("/Colaboradores");
  return data;
}

export async function buscarColaborador(id) {
  const { data } = await apiClient.get(`/Colaboradores/${id}`);
  return data;
}

export async function criarColaborador(payload) {
  const { data } = await apiClient.post(`/Colaboradores`, payload);
  return data;
}

export async function removerColaborador(id) {
  await apiClient.delete(`/Colaboradores/${id}`);
}
