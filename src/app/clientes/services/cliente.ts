// src/app/clientes/services/cliente.service.ts
import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Cliente, ClienteCreate, ClienteUpdate } from '../models/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private readonly API_URL = 'http://localhost:3000/api/cliente'; // Sin 's' al final

  // Signals para mantener el estado
  clientes = signal<Cliente[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  // Obtener todos los clientes
  getClientes(includeInactivos: boolean = false): Observable<Cliente[]> {
    this.loading.set(true);
    this.error.set(null);

    const params = new HttpParams().set('includeInactivos', includeInactivos.toString());

    return this.http.get<Cliente[]>(this.API_URL, { params }).pipe(
      tap({
        next: (clientes) => {
          this.clientes.set(clientes);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Error al cargar clientes');
          this.loading.set(false);
          console.error(err);
        }
      })
    );
  }

  // Obtener un cliente por ID
  getCliente(id: number): Observable<Cliente> {
    this.loading.set(true);
    return this.http.get<Cliente>(`${this.API_URL}/${id}`).pipe(
      tap({
        next: () => this.loading.set(false),
        error: (err) => {
          this.error.set('Error al cargar el cliente');
          this.loading.set(false);
          console.error(err);
        }
      })
    );
  }

  // Crear cliente
  createCliente(cliente: ClienteCreate): Observable<Cliente> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.post<Cliente>(this.API_URL, cliente).pipe(
      tap({
        next: (nuevoCliente) => {
          this.clientes.update(clientes => [...clientes, nuevoCliente]);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Error al crear cliente');
          this.loading.set(false);
          console.error(err);
        }
      })
    );
  }

  // Actualizar cliente
  updateCliente(id: number, cliente: Partial<ClienteCreate>): Observable<Cliente> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.put<Cliente>(`${this.API_URL}/${id}`, cliente).pipe(
      tap({
        next: (clienteActualizado) => {
          this.clientes.update(clientes =>
            clientes.map(c => c.id_cliente === id ? clienteActualizado : c)
          );
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Error al actualizar cliente');
          this.loading.set(false);
          console.error(err);
        }
      })
    );
  }

  // Activar/Desactivar cliente (toggle)
  toggleActivoCliente(id: number): Observable<{ message: string }> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.patch<{ message: string }>(`${this.API_URL}/${id}/toggle-activo`, {}).pipe(
      tap({
        next: () => {
          // Actualizar el estado en el signal (toggle)
          this.clientes.update(clientes =>
            clientes.map(c => c.id_cliente === id ? { ...c, activo: !c.activo } : c)
          );
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Error al cambiar estado del cliente');
          this.loading.set(false);
          console.error(err);
        }
      })
    );
  }

  // Hard delete - Eliminar permanentemente
  deleteCliente(id: number): Observable<{ deleted: boolean }> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.delete<{ deleted: boolean }>(`${this.API_URL}/${id}`).pipe(
      tap({
        next: () => {
          this.clientes.update(clientes => clientes.filter(c => c.id_cliente !== id));
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Error al eliminar cliente');
          this.loading.set(false);
          console.error(err);
        }
      })
    );
  }

  // Método para limpiar errores
  clearError() {
    this.error.set(null);
  }
}
