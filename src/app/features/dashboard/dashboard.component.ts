import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  stats = [
    { label: 'Total Campañas', value: '24', change: '+12%', trend: 'up' },
    { label: 'Mensajes Enviados', value: '1,234', change: '+8%', trend: 'up' },
    { label: 'Tasa de Apertura', value: '68%', change: '+5%', trend: 'up' },
    { label: 'Contactos Activos', value: '5,678', change: '+15%', trend: 'up' },
  ];
}

