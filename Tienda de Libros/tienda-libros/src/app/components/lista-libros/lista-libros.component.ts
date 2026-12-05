import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { LibroService } from '../../services/libro.service';
import { CarritoService } from '../../services/carrito.service';
import { Libro } from '../../models/libro.model';
import { TarjetaLibroComponent } from '../tarjeta-libro/tarjeta-libro.component';

@Component({
  selector: 'app-lista-libros',
  imports: [TarjetaLibroComponent],
  templateUrl: './lista-libros.component.html',
  styleUrl: './lista-libros.component.css',
})
export class ListaLibrosComponent implements OnInit {
  private readonly libroService = inject(LibroService);
  private readonly carrito = inject(CarritoService);

  readonly libros = signal<Libro[]>([]);
  readonly error = signal('');

  readonly busqueda = signal('');
  readonly categoria = signal('Todos');
  readonly categorias = computed(() => ['Todos', ...new Set(this.libros().map((l) => l.categoria))]);
  readonly filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    return this.libros().filter(
      (l) =>
        (this.categoria() === 'Todos' || l.categoria === this.categoria()) &&
        `${l.nombre} ${l.autor}`.toLowerCase().includes(texto),
    );
  });

  buscar(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  ngOnInit(): void {
    this.libroService.obtenerLibros().subscribe({
      next: (libros) => this.libros.set(libros),
      error: () => this.error.set('No se pudo cargar el listado de libros.'),
    });
  }

  agregarAlCarrito(libro: Libro): void {
    this.carrito.agregar(libro);
  }
}
