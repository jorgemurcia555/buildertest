import { Injectable, signal, effect } from '@angular/core';
import { StorageService } from './storage.service';
import { STORAGE_KEYS } from '../utils/constants';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private storage = new StorageService();
  
  // Signal para el tema actual
  currentTheme = signal<Theme>(this.getInitialTheme());
  isDark = signal<boolean>(this.currentTheme() === 'dark');

  constructor() {
    // Efecto para aplicar el tema cuando cambie
    effect(() => {
      const theme = this.currentTheme();
      this.applyTheme(theme);
      this.storage.setItem(STORAGE_KEYS.THEME, theme);
    });

    // Aplicar tema inicial
    this.applyTheme(this.currentTheme());
  }

  /**
   * Cambia el tema
   */
  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    this.isDark.set(theme === 'dark');
  }

  /**
   * Alterna entre light y dark
   */
  toggleTheme(): void {
    const newTheme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  /**
   * Obtiene el tema inicial desde localStorage o preferencia del sistema
   */
  private getInitialTheme(): Theme {
    const savedTheme = this.storage.getItem<Theme>(STORAGE_KEYS.THEME);
    if (savedTheme) {
      return savedTheme;
    }

    // Verificar preferencia del sistema
    if (typeof window !== 'undefined' && window.matchMedia) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    }

    return 'light';
  }

  /**
   * Aplica el tema al documento
   */
  private applyTheme(theme: Theme): void {
    if (typeof document === 'undefined') return;

    const html = document.documentElement;
    
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }
}

