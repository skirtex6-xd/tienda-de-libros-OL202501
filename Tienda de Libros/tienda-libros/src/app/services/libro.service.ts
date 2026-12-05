import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro.model';

/** Obtiene el listado de libros. Se puede cambiar el JSON por una API real. */
@Injectable({ providedIn: 'root' })
export class LibroService {
  private readonly http = inject(HttpClient);

  obtenerLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>('libros.json');
  }
}
