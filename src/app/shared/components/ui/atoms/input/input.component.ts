import { Component, input, output, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {
  // Inputs
  type = input<InputType>('text');
  placeholder = input<string>('');
  label = input<string>();
  disabled = input(false);
  required = input(false);
  readonly = input(false);
  error = input<string>();
  hint = input<string>();
  icon = input<string>();
  iconPosition = input<'left' | 'right'>('left');

  // Outputs
  valueChange = output<string>();
  blur = output<FocusEvent>();
  focus = output<FocusEvent>();

  value = '';
  private onChange = (value: string) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Note: disabled is a signal input, so we can't set it directly
    // This is handled by Angular's form control
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
    this.valueChange.emit(this.value);
  }

  onBlurEvent(event: FocusEvent): void {
    this.onTouched();
    this.blur.emit(event);
  }

  onFocusEvent(event: FocusEvent): void {
    this.focus.emit(event);
  }
}

