// src/app/clientes/cliente-list/cliente-list.ts
import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../services/cliente';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cliente-list.html',
  styleUrl: './cliente-list.scss'
})
export class ClienteList implements OnInit {
  // Inyección moderna con inject()
  clienteService = inject(ClienteService);

  // Acceso directo a los signals del servicio
  clientes = this.clienteService.clientes;
  loading = this.clienteService.loading;
  error = this.clienteService.error;

  // Signal para controlar el checkbox
  includeInactivos = signal<boolean>(false);

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.clienteService.getClientes(this.includeInactivos()).subscribe();
  }

  toggleIncludeInactivos() {
    this.includeInactivos.update(value => !value);
    this.cargarClientes();
  }

  toggleActivoCliente(id: number | undefined, activo: boolean | undefined) {
    if (!id) return;

    const accion = activo ? 'desactivar' : 'activar';

    if (confirm(`¿Deseas ${accion} este cliente?`)) {
      this.clienteService.toggleActivoCliente(id).subscribe({
        next: (response) => {
          console.log(response.message);
          // Si no está mostrando inactivos y se desactivó, recargar
          if (!this.includeInactivos() && activo) {
            this.cargarClientes();
          }
        },
        error: (err) => {
          alert(err.error?.message || `Error al ${accion} el cliente`);
        }
      });
    }
  }

  eliminarCliente(id: number | undefined) {
    if (!id) return;

    if (confirm('⚠️ ATENCIÓN: ¿Estás seguro de ELIMINAR PERMANENTEMENTE este cliente?\n\nEsta acción NO se puede deshacer y eliminará todos los datos relacionados.')) {
      this.clienteService.deleteCliente(id).subscribe({
        next: () => {
          console.log('Cliente eliminado permanentemente');
        },
        error: (err) => {
          alert(err.error?.message || 'Error al eliminar el cliente');
        }
      });
    }
  }
}
