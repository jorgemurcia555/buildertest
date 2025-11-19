import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

type SpinnerSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.scss']
})
export class SpinnerComponent {
  size = input<SpinnerSize>('md');
  color = input<'primary' | 'white' | 'gray'>('primary');

  sizeClasses = (): string => {
    const sizes = {
      sm: 'w-4 h-4',
      md: 'w-8 h-8',
      lg: 'w-12 h-12',
    };
    return sizes[this.size()];
  };

  colorClasses = (): string => {
    const colors = {
      primary: 'text-primary-500',
      white: 'text-white',
      gray: 'text-gray-500',
    };
    return colors[this.color()];
  };
}

