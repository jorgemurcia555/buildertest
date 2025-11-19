import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="error-container">
      <h1>403</h1>
      <h2>Access Denied</h2>
      <p>You don't have permission to access this resource.</p>
      <a routerLink="/dashboard">Go to Dashboard</a>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      padding: 24px;
    }
    h1 { font-size: 72px; font-weight: 700; margin: 0; }
    h2 { font-size: 32px; margin: 16px 0; }
    p { font-size: 18px; color: #6b7280; margin-bottom: 24px; }
    a { color: #0ea5e9; text-decoration: none; font-weight: 500; }
  `]
})
export class ForbiddenComponent {}

