import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="reset-password-container"><h1>Reset Password</h1><p>Reset password component - Coming soon</p></div>',
  styles: ['.reset-password-container { padding: 24px; }']
})
export class ResetPasswordComponent {}

