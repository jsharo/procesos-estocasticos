# API Backend - Calculadora de Procesos Estocásticos

## Endpoint Principal

**POST** `/api/calculate`

### Request Body

```typescript
{
  "n": number,          // Número de elementos disponibles
  "k": number,          // Número de posiciones a llenar
  "type": string        // Tipo de cálculo: "variacion_con_repeticion" | "combinacion" | "permutacion"
}
```

### Response Body

```typescript
{
  "result": number,     // Resultado del cálculo
  "formula": string,    // Fórmula utilizada (ej: "n^k")
  "steps": string[],    // Pasos del cálculo (opcional)
  "timestamp": Date     // Fecha y hora del cálculo
}
```

## Ejemplos de Request/Response

### Variaciones con Repetición
**Request:**
```json
{
  "n": 10,
  "k": 6,
  "type": "variacion_con_repeticion"
}
```

**Response:**
```json
{
  "result": 1000000,
  "formula": "V(n,k) = n^k = 10^6",
  "steps": [
    "Variaciones con repetición",
    "n = 10 (elementos disponibles)",
    "k = 6 (posiciones a llenar)", 
    "V(10,6) = 10^6 = 1,000,000"
  ],
  "timestamp": "2025-10-21T10:30:00Z"
}
```

### Combinaciones
**Request:**
```json
{
  "n": 5,
  "k": 3,
  "type": "combinacion"
}
```

**Response:**
```json
{
  "result": 10,
  "formula": "C(n,k) = n! / (k!(n-k)!) = 5! / (3!2!)",
  "steps": [
    "Combinaciones sin repetición",
    "n = 5, k = 3",
    "C(5,3) = 5! / (3! × 2!)",
    "C(5,3) = 120 / (6 × 2) = 120 / 12 = 10"
  ],
  "timestamp": "2025-10-21T10:30:00Z"
}
```

### Permutaciones
**Request:**
```json
{
  "n": 5,
  "k": 3,
  "type": "permutacion"
}
```

**Response:**
```json
{
  "result": 60,
  "formula": "P(n,k) = n! / (n-k)! = 5! / 2!",
  "steps": [
    "Permutaciones sin repetición", 
    "n = 5, k = 3",
    "P(5,3) = 5! / (5-3)!",
    "P(5,3) = 120 / 2! = 120 / 2 = 60"
  ],
  "timestamp": "2025-10-21T10:30:00Z"
}
```

## Códigos de Estado HTTP

- **200 OK**: Cálculo exitoso
- **400 Bad Request**: Parámetros inválidos (n o k negativos, tipo desconocido)
- **422 Unprocessable Entity**: Valores fuera de rango permitido
- **500 Internal Server Error**: Error interno del servidor

## Validaciones del Backend

1. **n y k deben ser números enteros positivos**
2. **k <= n** (para combinaciones y permutaciones sin repetición)
3. **n <= 1000** (límite para evitar cálculos excesivos)
4. **k <= 20** (límite para evitar resultados enormes)
5. **type debe ser uno de los valores permitidos**

## Ejemplo de Error Response

```json
{
  "error": "Invalid parameters",
  "message": "n and k must be positive integers",
  "code": 400,
  "timestamp": "2025-10-21T10:30:00Z"
}
```

## Notas de Implementación

- El frontend incluye un **fallback local** si el backend no está disponible
- Se recomienda implementar **rate limiting** para evitar abuso
- Los cálculos grandes deben tener **timeouts apropiados**
- Considerar **cache** para resultados frecuentes