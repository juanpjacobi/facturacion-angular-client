// src/app/clientes/models/cliente.ts

export interface Direccion {
  id?: number;
  calle: string;
  numeracion: string;
  barrio: string;
  piso?: string;
  departamento?: string;
  id_localidad: number;
  // Estos campos vienen del backend cuando hace el populate/join
  localidad?: {
    id: number;
    nombre: string;
    provincia?: {
      id: number;
      nombre: string;
    };
  };
}

export interface DireccionCreate {
  calle: string;
  numeracion: string;
  barrio: string;
  piso?: string;
  departamento?: string;
  id_localidad: number;
}

export interface Cliente {
  id_cliente?: number;
  razon_social: string;
  nombre_fantasia?: string;
  identificador_fiscal: string;
  telefono?: string;
  email?: string;
  valor_hora?: number | null;
  id_condicion_iva: number;
  ingresos_brutos?: string;
  contacto_nombre?: string;
  contacto_telefono?: string;
  contacto_email?: string;
  observaciones?: string;
  activo?: boolean;
  direccion: Direccion;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ClienteCreate {
  razon_social: string;
  nombre_fantasia?: string;
  identificador_fiscal: string;
  telefono?: string;
  email?: string;
  valor_hora?: number | null;
  id_condicion_iva: number;
  ingresos_brutos?: string;
  contacto_nombre?: string;
  contacto_telefono?: string;
  contacto_email?: string;
  observaciones?: string;
  activo?: boolean;
  direccion: DireccionCreate;
}

export interface ClienteUpdate extends Partial<ClienteCreate> {
  id_cliente: number;
}

// Interface para las opciones de Condición IVA
export interface CondicionIVA {
  id: number;
  descripcion: string;
}
