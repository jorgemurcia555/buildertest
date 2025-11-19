import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { User } from '../models/user.model';
import { LoginCredentials, RegisterData, AuthResponse, TokenPayload } from '../models/auth.model';
import { StorageService } from './storage.service';
import { STORAGE_KEYS, TOKEN_EXPIRY_BUFFER } from '../utils/constants';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = STORAGE_KEYS.ACCESS_TOKEN;
  private readonly REFRESH_KEY = STORAGE_KEYS.REFRESH_TOKEN;
  private readonly USER_KEY = STORAGE_KEYS.USER_DATA;
  private readonly TOKEN_EXPIRY_BUFFER = TOKEN_EXPIRY_BUFFER;
  
  private http = inject(HttpClient);
  private router = inject(Router);
  private storage = inject(StorageService);
  
  // State signals
  currentUser = signal<User | null>(null);
  isAuthenticated = signal(false);
  isLoading = signal(false);
  
  // Computed values
  userRole = computed(() => this.currentUser()?.role);
  isAdmin = computed(() => {
    const role = this.userRole();
    return role === 'admin' || role === 'super_admin';
  });

  private refreshTokenTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    this.initAuth();
  }

  /**
   * Inicializa la autenticación al cargar la app
   */
  private initAuth(): void {
    const token = this.getToken();
    if (token && !this.isTokenExpired(token)) {
      this.loadUserFromToken(token);
      const payload = this.decodeToken(token);
      if (payload) {
        this.scheduleTokenRefresh(payload.exp);
      }
    } else {
      this.clearAuth();
    }
  }

  /**
   * Login con email y password
   */
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    this.isLoading.set(true);
    
    return this.http.post<AuthResponse>('/api/auth/login', credentials).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => this.handleAuthError(error)),
      tap(() => this.isLoading.set(false))
    );
  }

  /**
   * Registro de nuevo usuario
   */
  register(userData: RegisterData): Observable<AuthResponse> {
    this.isLoading.set(true);
    
    return this.http.post<AuthResponse>('/api/auth/register', userData).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => this.handleAuthError(error)),
      tap(() => this.isLoading.set(false))
    );
  }

  /**
   * Logout - limpia todo y redirige
   */
  logout(): void {
    this.clearAuth();
    this.clearRefreshTimeout();
    this.router.navigate(['/auth/login']);
  }

  /**
   * Refresh token antes de que expire
   */
  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken();
    
    if (!refreshToken) {
      this.logout();
      return throwError(() => new Error('No refresh token available'));
    }

    return this.http.post<AuthResponse>('/api/auth/refresh', { refreshToken }).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => {
        this.logout();
        return throwError(() => error);
      })
    );
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticatedUser(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }

  /**
   * Verifica si el usuario tiene un rol específico
   */
  hasRole(roles: string[]): boolean {
    const userRole = this.userRole();
    return userRole ? roles.includes(userRole) : false;
  }

  // ==================== PRIVATE METHODS ====================

  private handleAuthSuccess(response: AuthResponse): void {
    // Guardar tokens
    this.setToken(response.accessToken);
    this.setRefreshToken(response.refreshToken);
    
    // Decodificar y validar token
    const payload = this.decodeToken(response.accessToken);
    
    if (payload) {
      // Guardar usuario
      const user: User = {
        id: response.user.id,
        email: response.user.email,
        name: response.user.name,
        avatar: response.user.avatar,
        role: response.user.role,
      };
      
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
      this.saveUser(user);
      
      // Programar refresh automático
      this.scheduleTokenRefresh(payload.exp);
    }
  }

  private handleAuthError(error: any): Observable<never> {
    this.isLoading.set(false);
    console.error('Auth error:', error);
    
    // Aquí puedes agregar lógica de manejo de errores específicos
    if (error.status === 401) {
      this.clearAuth();
    }
    
    return throwError(() => error);
  }

  private decodeToken(token: string): TokenPayload | null {
    try {
      return jwtDecode<TokenPayload>(token);
    } catch (error) {
      console.error('Token decode error:', error);
      return null;
    }
  }

  private isTokenExpired(token: string): boolean {
    const payload = this.decodeToken(token);
    if (!payload) return true;
    
    const expiryTime = payload.exp * 1000;
    const currentTime = Date.now();
    
    return currentTime >= expiryTime;
  }

  private scheduleTokenRefresh(exp: number): void {
    this.clearRefreshTimeout();
    
    const expiryTime = exp * 1000;
    const refreshTime = expiryTime - this.TOKEN_EXPIRY_BUFFER - Date.now();
    
    if (refreshTime > 0) {
      this.refreshTokenTimeout = setTimeout(() => {
        this.refreshToken().subscribe();
      }, refreshTime);
    } else {
      // Token ya expiró o está por expirar
      this.refreshToken().subscribe();
    }
  }

  private clearRefreshTimeout(): void {
    if (this.refreshTokenTimeout) {
      clearTimeout(this.refreshTokenTimeout);
      this.refreshTokenTimeout = undefined;
    }
  }

  private loadUserFromToken(token: string): void {
    const userData = this.getUserFromStorage();
    if (userData) {
      this.currentUser.set(userData);
      this.isAuthenticated.set(true);
    }
  }

  private clearAuth(): void {
    this.storage.removeItem(this.TOKEN_KEY);
    this.storage.removeItem(this.REFRESH_KEY);
    this.storage.removeItem(this.USER_KEY);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }

  // Storage helpers
  getToken(): string | null {
    return this.storage.getItem<string>(this.TOKEN_KEY);
  }

  private setToken(token: string): void {
    this.storage.setItem(this.TOKEN_KEY, token);
  }

  private getRefreshToken(): string | null {
    return this.storage.getItem<string>(this.REFRESH_KEY);
  }

  private setRefreshToken(token: string): void {
    this.storage.setItem(this.REFRESH_KEY, token);
  }

  private saveUser(user: User): void {
    this.storage.setItem(this.USER_KEY, user);
  }

  private getUserFromStorage(): User | null {
    return this.storage.getItem<User>(this.USER_KEY);
  }
}

