import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Clienta } from '../models/clienta';

export interface CreateClientaPayload {
  _id?: string;
  nombre: string;
  edad: number;
  telefono: string;
  tecnicaFavorita: string;
  password: string;
}

export interface LoginClientaPayload {
  telefono: string;
  password: string;
}

export interface LoginClientaResponse {
  ok: boolean;
  message: string;
  clienta: Clienta;
}

@Injectable({ providedIn: 'root' })
export class ClientaService {
  private readonly URL_API = 'http://localhost:3000/api/clientas'; // URL del backend

  selectedClienta: Clienta = new Clienta();
  clientas: Clienta[] = [];

  constructor(private http: HttpClient) {}

  // ===== CRUD básico =====
  getClientas(): Observable<Clienta[]> {
    return this.http.get<Clienta[]>(this.URL_API);
  }

  getClienta(id: string): Observable<Clienta> {
    return this.http.get<Clienta>(`${this.URL_API}/${id}`);
  }

  postClienta(clienta: CreateClientaPayload): Observable<Clienta> {
    return this.http.post<Clienta>(this.URL_API, clienta);
  }

  loginClienta(payload: LoginClientaPayload): Observable<LoginClientaResponse> {
    return this.http.post<LoginClientaResponse>(`${this.URL_API}/login`, payload);
  }

  updateClienta(id: string, clienta: Clienta): Observable<Clienta> {
    return this.http.put<Clienta>(`${this.URL_API}/${id}`, clienta);
  }

  deleteClienta(id: string): Observable<void> {
    return this.http.delete<void>(`${this.URL_API}/${id}`);
  }

  // ===== Password (paso "Continuar") =====
  setPassword(id: string, password: string): Observable<{ ok: boolean }> {
    return this.http.put<{ ok: boolean }>(`${this.URL_API}/${id}/password`, { password });
  }

  // (Opcional) Alias si ya usabas "putClienta" en otras partes:
  putClienta(id: string, clienta: Clienta): Observable<Clienta> {
    return this.updateClienta(id, clienta);
  }
}
