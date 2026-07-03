import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { LoginRequest, User } from '../models/user.model';

const STORAGE_KEY = 'ford_dashboard_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;

  private currentUserSubject = new BehaviorSubject<User | null>(this.readStoredUser());
  currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  private readStoredUser(): User | null {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  // Calls the REAL backend: POST http://localhost:3001/login
  // Body must match api.js: { nome, senha }
  login(nome: string, senha: string): Observable<User> {
    const payload: LoginRequest = { nome, senha };

    return this.http.post<User>(`${this.apiUrl}/login`, payload).pipe(
      tap((user) => {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        this.currentUserSubject.next(user);
      }),
      catchError((err: HttpErrorResponse) => {
        const message = err.error?.message || 'Falha na comunicação com o servidor!';
        return throwError(() => new Error(message));
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem(STORAGE_KEY);
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
