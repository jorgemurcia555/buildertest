import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss']
})
export class BadgeComponent {
  variant = input<BadgeVariant>('primary');
  size = input<BadgeSize>('md');
  dot = input(false);

  badgeClasses = (): string => {
    return [
      `badge-${this.variant()}`,
      `badge-${this.size()}`,
      this.dot() ? 'badge-dot' : ''
    ].filter(Boolean).join(' ');
  };
}

