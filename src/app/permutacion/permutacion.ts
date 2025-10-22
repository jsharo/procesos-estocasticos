import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CalculationService } from '../services/calculation.service';

@Component({
  selector: 'app-permutacion',
  imports: [CommonModule, FormsModule],
  templateUrl: './permutacion.html',
  styleUrl: './permutacion.css'
})
export class Permutacion {
  // Propiedades del componente
  nValue: number | null = null;           // Solo necesitas n (no r como en variaciones)
  result: number[][] | null = null;       // Array de arrays para las permutaciones
  count: number | null = null;            // Número total de permutaciones (n!)
  isLoading: boolean = false;             // Estado de carga
  errorMessage: string | null = null;     // Manejo de errores

  constructor(private calculationService: CalculationService) {}

  /**
   * Método principal para calcular permutaciones
   */
  calculateResult(): void {
    // Validaciones del frontend
    if (!this.nValue || this.nValue <= 0) {
      this.errorMessage = 'Por favor ingresa un número válido mayor a 0';
      this.result = null;
      this.count = null;
      return;
    }
    
    // Validación de rendimiento
    if (this.nValue > 8) {
      this.errorMessage = 'Por rendimiento, usa valores menores o iguales a 8';
      this.result = null;
      this.count = null;
      return;
    }

    // Iniciar el cálculo
    this.isLoading = true;
    this.errorMessage = null;
    
    // Llamar al servicio del backend
    this.calculationService.generatePermutations(this.nValue)
      .subscribe({
        next: (response) => {
          this.result = response.result;      // Array de permutaciones
          this.count = response.count;        // Número total
          this.isLoading = false;
          console.log('Permutaciones calculadas:', response);
        },
        error: (error) => {
          console.error('Error al calcular permutaciones:', error);
          this.errorMessage = 'Error al conectar con el servidor';
          this.result = null;
          this.count = null;
          this.isLoading = false;
        }
      });
  }

  /**
   * Método para limpiar todos los campos
   */
  clearCalculation(): void {
    this.nValue = null;
    this.result = null;
    this.count = null;
    this.errorMessage = null;
    this.isLoading = false;
  }

  /**
   * Método auxiliar para formatear una permutación como string
   */
  formatPermutation(permutation: number[]): string {
    return '[' + permutation.join(', ') + ']';
  }

  /**
   * Método para verificar si hay resultados para mostrar
   */
  hasResults(): boolean {
    return this.result !== null && this.result.length > 0;
  }
}