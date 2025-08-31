import axios, { Axios } from "axios";
import { Puesto, Departamento, Persona } from "../types";

const API_BASE = 'http://localhost:5179/api';

export const getDepartamentos = async (): Promise<Departamento[]> => {
  const { data } = await axios.get<Departamento[]>(`${API_BASE}/departamento`);
  return data;
};

export const getPuestos = async (): Promise<Puesto[]> => {
  const { data } = await axios.get<Puesto[]>(`${API_BASE}/puesto`);
  return data;
};

export const guardarPersona = async (persona: Persona) => {
  const { data } = await axios.post(`${API_BASE}/persona/insertar`, persona);
  return data;
};

export const buscarPersonas = async (value?: string): Promise<Persona[]> => {
  const body: any = {};
  if (value) {
    body.nombre = value;
    body.departamento = value;
  }
  const { data } = await axios.post<Persona[]>(`${API_BASE}/persona/buscar`, body);
  return data;
};