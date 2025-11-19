import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="register-container"><h1>Register</h1><p>Register component - Coming soon</p></div>',
  styles: ['.register-container { padding: 24px; }']
})
export class RegisterComponent {}

