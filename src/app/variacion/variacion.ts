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
  nValue: number | null = null;
  kValue: number | null = null;
  result: number | null = null;
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(private calculationService: CalculationService) {}

  calculateResult(): void {
    if (this.nValue && this.kValue && this.nValue > 0 && this.kValue > 0) {
      this.isLoading = true;
      this.errorMessage = null;
      
      this.calculationService.calculateVariationWithRepetition(this.nValue, this.kValue)
        .subscribe({
          next: (response) => {
            this.result = response.result;
            this.isLoading = false;
          },
          error: (error) => {
            console.error('Error al calcular:', error);
            this.errorMessage = 'Error al conectar con el servidor. Calculando localmente...';
            // Fallback: calcular localmente si falla el backend
            this.result = Math.pow(this.nValue!, this.kValue!);
            this.isLoading = false;
          }
        });
    } else {
      this.result = null;
      this.errorMessage = null;
    }
  }

  // Método para limpiar los campos
  clearCalculation(): void {
    this.nValue = null;
    this.kValue = null;
    this.result = null;
    this.errorMessage = null;
    this.isLoading = false;
  }
}
