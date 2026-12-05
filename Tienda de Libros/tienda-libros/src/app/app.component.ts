import { Component } from '@angular/core';
import { EncabezadoComponent } from './components/encabezado/encabezado.component';
import { ListaLibrosComponent } from './components/lista-libros/lista-libros.component';

@Component({
  selector: 'app-root',
  imports: [EncabezadoComponent, ListaLibrosComponent],
  template: '<app-encabezado /><app-lista-libros />',
})
export class AppComponent {}
