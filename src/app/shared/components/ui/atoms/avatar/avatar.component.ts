import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.scss']
})
export class AvatarComponent {
  src = input<string>();
  alt = input<string>('Avatar');
  size = input<AvatarSize>('md');
  status = input<'online' | 'offline' | 'away' | 'busy'>();
  name = input<string>();

  sizeClasses = (): string => {
    const sizes = {
      xs: 'w-6 h-6 text-xs',
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
      xl: 'w-16 h-16 text-xl',
    };
    return sizes[this.size()];
  };

  initials = (): string => {
    if (!this.name()) return '';
    const parts = this.name().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return this.name()[0].toUpperCase();
  };
}

