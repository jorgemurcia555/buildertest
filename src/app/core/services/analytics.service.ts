import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { APP_CONFIG } from '../config/app.config';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  constructor(private router: Router) {
    if (APP_CONFIG.googleAnalytics.trackingId) {
      this.initGoogleAnalytics();
      this.trackPageViews();
    }
  }

  /**
   * Inicializa Google Analytics
   */
  private initGoogleAnalytics(): void {
    if (typeof window === 'undefined' || !APP_CONFIG.googleAnalytics.trackingId) {
      return;
    }

    // Cargar script de Google Analytics
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${APP_CONFIG.googleAnalytics.trackingId}`;
    document.head.appendChild(script);

    // Inicializar gtag
    (window as any).dataLayer = (window as any).dataLayer || [];
    function gtag(...args: any[]) {
      (window as any).dataLayer.push(args);
    }
    (window as any).gtag = gtag;

    gtag('js', new Date());
    gtag('config', APP_CONFIG.googleAnalytics.trackingId);
  }

  /**
   * Trackea las vistas de página automáticamente
   */
  private trackPageViews(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.trackPageView(event.urlAfterRedirects);
      });
  }

  /**
   * Trackea una vista de página
   */
  trackPageView(url: string): void {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', APP_CONFIG.googleAnalytics.trackingId, {
        page_path: url,
      });
    }
  }

  /**
   * Trackea un evento
   */
  trackEvent(eventName: string, eventParams?: Record<string, any>): void {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, eventParams);
    }
  }

  /**
   * Trackea una conversión
   */
  trackConversion(conversionId: string, value?: number, currency?: string): void {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: conversionId,
        value: value,
        currency: currency || 'USD',
      });
    }
  }
}

