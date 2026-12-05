import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Libro } from '../../models/libro.model';

@Component({
  selector: 'app-tarjeta-libro',
  imports: [CurrencyPipe],
  templateUrl: './tarjeta-libro.component.html',
  styleUrl: './tarjeta-libro.component.css',
})
export class TarjetaLibroComponent {
  readonly libro = input.required<Libro>();
  readonly agregar = output<Libro>();
}
