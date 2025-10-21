import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  private router = inject(Router);

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  showInfo(): void {
    alert('Aplicación de Procesos Estocásticos - Versión 1.0\nDesarrollada para el estudio de combinatoria.');
  }

  showHelp(): void {
    alert('Ayuda:\n- Usa las secciones de Combinaciones y Variaciones\n- Ingresa los parámetros solicitados\n- Obtén resultados instantáneos');
  }
}
