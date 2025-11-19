import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="forgot-password-container"><h1>Forgot Password</h1><p>Forgot password component - Coming soon</p></div>',
  styles: ['.forgot-password-container { padding: 24px; }']
})
export class ForgotPasswordComponent {}

