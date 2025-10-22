import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Interfaces para requests
export interface PermutationRequest {
  n: number;
}

export interface VariationRequest {
  n: number;
  r: number;
}

// Interface para response del backend
export interface CombinatoricsResponse {
  result: number[][];
  count: number;
  operation: 'permutation' | 'variation_with_repetition';
}

@Injectable({
  providedIn: 'root'
})
export class CalculationService {
  private readonly apiUrl = 'http://localhost:3000'; // URL del backend NestJS

  constructor(private http: HttpClient) {}

  //Métodos que apuntan al Backend
  generatePermutations(n: number): Observable<any> {
    return this.http.post('http://localhost:3000/combinatorics/permutations', {
      n: n
    });
  }

  generateVariationsWithRepetition(n: number, r: number): Observable<any> {
    return this.http.post('http://localhost:3000/combinatorics/variations-with-repetition', {
      n: n,
      r: r
    });
  }
}