import { Injectable, computed, signal } from '@angular/core';
import { Libro } from '../models/libro.model';

export interface ItemCarrito {
  libro: Libro;
  unidades: number;
}

/** Guarda el estado del carrito y calcula cantidades y total. */
@Injectable({ providedIn: 'root' })
export class CarritoService {
  private readonly lista = signal<ItemCarrito[]>([]);

  readonly items = this.lista.asReadonly();
  readonly cantidad = computed(() => this.lista().reduce((n, i) => n + i.unidades, 0));
  readonly total = computed(() => this.lista().reduce((s, i) => s + i.libro.precio * i.unidades, 0));
  readonly abierto = signal(false);

  agregar(libro: Libro): void {
    this.lista.update((items) =>
      items.some((i) => i.libro.id === libro.id)
        ? items.map((i) => (i.libro.id === libro.id ? { ...i, unidades: i.unidades + 1 } : i))
        : [...items, { libro, unidades: 1 }],
    );
  }

  quitar(id: number): void {
    this.lista.update((items) =>
      items
        .map((i) => (i.libro.id === id ? { ...i, unidades: i.unidades - 1 } : i))
        .filter((i) => i.unidades > 0),
    );
  }

  vaciar(): void {
    this.lista.set([]);
  }
}
