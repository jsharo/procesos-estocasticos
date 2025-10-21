import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface CalculationRequest {
  n: number;
  k: number;
  type: 'variacion_con_repeticion' | 'combinacion' | 'permutacion';
}

export interface CalculationResponse {
  result: number;
  formula: string;
  steps?: string[];
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class CalculationService {
  private readonly apiUrl = '/api/calculate';

  constructor(private http: HttpClient) {}

  /**
   * Calcula variaciones con repetición
   */
  calculateVariationWithRepetition(n: number, k: number): Observable<CalculationResponse> {
    const request: CalculationRequest = {
      n,
      k,
      type: 'variacion_con_repeticion'
    };

    return this.http.post<CalculationResponse>(this.apiUrl, request)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Calcula combinaciones
   */
  calculateCombination(n: number, k: number): Observable<CalculationResponse> {
    const request: CalculationRequest = {
      n,
      k,
      type: 'combinacion'
    };

    return this.http.post<CalculationResponse>(this.apiUrl, request)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Calcula permutaciones
   */
  calculatePermutation(n: number, k: number): Observable<CalculationResponse> {
    const request: CalculationRequest = {
      n,
      k,
      type: 'permutacion'
    };

    return this.http.post<CalculationResponse>(this.apiUrl, request)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Manejo de errores
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'Error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      // Error del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del servidor
      errorMessage = `Error del servidor: ${error.status} - ${error.message}`;
    }
    
    console.error('Error en CalculationService:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}