import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CalculationService } from '../services/calculation.service';

@Component({
  selector: 'app-variacion',
  imports: [CommonModule, FormsModule],
  templateUrl: './variacion.html',
  styleUrl: './variacion.css'
})
export class Variacion {
  // Propiedades de entrada
  nValue: number | null = null;
  kValue: number | null = null;
  
  // Propiedades de respuesta del backend
  result: number[][] | null = null;  // Array de arrays para las variaciones
  count: number | null = null;       // Número total de variaciones
  
  // Estados de la UI
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(private calculationService: CalculationService) {}

  calculateResult(): void {
    // Validación básica de entrada
    if (!this.nValue || !this.kValue || this.nValue <= 0 || this.kValue <= 0) {
      this.errorMessage = 'Por favor ingresa valores válidos para n y k (números positivos)';
      this.result = null;
      this.count = null;
      return;
    }

    // Validación adicional para evitar cálculos muy grandes
    if (this.nValue > 8 || this.kValue > 6) {
      this.errorMessage = 'Usa valores n menores a 10 y k menores a 6.';
      return;
    }

    // Iniciar comunicación con el backend
    this.isLoading = true;
    this.errorMessage = null;
    
    this.calculationService.generateVariationsWithRepetition(this.nValue, this.kValue)
      .subscribe({
        next: (response) => {
          // Procesar respuesta exitosa del backend
          this.result = response.result;      // Array de variaciones desde backend
          this.count = response.count;        // Conteo desde backend
          this.isLoading = false;
        },
        error: (error) => {
          // Manejo detallado de errores
          console.error('Error al calcular variaciones:', error);
          
          if (error.status === 400) {
            this.errorMessage = 'Datos inválidos enviados al servidor';
          } else if (error.status === 500) {
            this.errorMessage = 'Error interno del servidor';
          } else if (error.status === 0) {
            this.errorMessage = 'No se pudo conectar con el servidor. Verifica que esté ejecutándose';
          } else {
            this.errorMessage = 'Error al conectar con el servidor';
          }
          
          this.result = null;
          this.count = null;
          this.isLoading = false;
        }
      });
  }

  // Método para limpiar todos los campos
  clearCalculation(): void {
    this.nValue = null;
    this.kValue = null;
    this.result = null;
    this.count = null;
    this.errorMessage = null;
    this.isLoading = false;
  }

  // Método opcional para verificar si hay resultados válidos
  hasResults(): boolean {
    return this.result !== null && this.result.length > 0;
  }

  formatVariation(variation: number[]): string {
  return '[' + variation.join(', ') + ']';
}
}