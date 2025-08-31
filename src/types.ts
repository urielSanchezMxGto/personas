export interface Persona {
  idpersona?: number;
  nombre: string;
  edad: number;
  correo?: string;
  idpuesto: number;
  iddepartamento: number;
  puesto?: string;
  departamento?: string;
}

export interface Departamento {
  iddepartamento: number;
  descripcion: string;
}

export interface Puesto {
  idpuesto: number;
  descripcion: string;
}