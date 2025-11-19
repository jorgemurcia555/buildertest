import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ThemeService } from '../../../../core/services/theme.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private themeService = inject(ThemeService);
  private notificationService = inject(NotificationService);

  currentUser = this.authService.currentUser;
  isDark = this.themeService.isDark;
  notifications = this.notificationService.notifications;
  searchQuery = signal('');
  showUserMenu = signal(false);
  showNotifications = signal(false);

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleUserMenu(): void {
    this.showUserMenu.update(v => !v);
  }

  toggleNotifications(): void {
    this.showNotifications.update(v => !v);
  }

  logout(): void {
    this.authService.logout();
  }

  onSearch(query: string): void {
    this.searchQuery.set(query);
    // Implementar búsqueda
  }
}

