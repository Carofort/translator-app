import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Tipamos la respuesta del backend para tener autocompletado y seguridad de tipos
export interface PingResponse {
  status: string;
  message: string;
  timestamp: string;
}

export interface TranslationResponse {
  originalText: string;
  detectedLanguage: string;
  translatedText: string;
  targetLanguage: string;
}


@Injectable({
  providedIn: 'root' // singleton disponible en toda la app sin registrarlo manualmente
})
export class ApiService {
  // Usamos ruta relativa '/api/ping': en desarrollo la resuelve el proxy (paso 6),
  // y en producción apuntará al dominio real de Render (lo configuramos en Fase 10
  // con environment.ts / environment.prod.ts).
  private readonly baseUrl = '/api';

  constructor(private http: HttpClient) {}

  ping(): Observable<PingResponse> {
    return this.http.get<PingResponse>(`${this.baseUrl}/ping`);
  }

  translate(text: string, targetLanguage: string): Observable<TranslationResponse> {
  return this.http.post<TranslationResponse>(`${this.baseUrl}/translate`, {
    text,
    targetLanguage
  });
}
}