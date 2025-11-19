import { AbstractControl, ValidationErrors, ValidatorFn, AsyncValidatorFn } from '@angular/forms';
import { Observable, of, delay, map } from 'rxjs';

export class SecurityValidators {
  /**
   * Validador de contraseña fuerte
   * Requisitos:
   * - Mínimo 12 caracteres
   * - Al menos una mayúscula
   * - Al menos una minúscula
   * - Al menos un número
   * - Al menos un carácter especial
   */
  static strongPassword(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;

      const hasUpperCase = /[A-Z]/.test(value);
      const hasLowerCase = /[a-z]/.test(value);
      const hasNumeric = /[0-9]/.test(value);
      const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
      const isLongEnough = value.length >= 12;

      const passwordValid = 
        hasUpperCase && 
        hasLowerCase && 
        hasNumeric && 
        hasSpecial && 
        isLongEnough;

      return passwordValid ? null : {
        strongPassword: {
          hasUpperCase,
          hasLowerCase,
          hasNumeric,
          hasSpecial,
          isLongEnough,
          minLength: 12
        }
      };
    };
  }

  /**
   * Validador anti-XSS
   * Detecta patrones peligrosos en inputs
   */
  static noXSS(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;

      const xssPatterns = [
        /<script/i,
        /javascript:/i,
        /onerror=/i,
        /onclick=/i,
        /onload=/i,
        /<iframe/i,
        /eval\(/i,
        /expression\(/i
      ];

      const hasXSS = xssPatterns.some(pattern => pattern.test(value));
      return hasXSS ? { xss: { value } } : null;
    };
  }

  /**
   * Validador anti-SQL Injection
   */
  static noSQLInjection(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;

      const sqlPatterns = [
        /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE)\b)/i,
        /(--)/,
        /(;.*--)/,
        /('.*OR.*')/i,
        /(\bUNION\b.*\bSELECT\b)/i
      ];

      const hasSQLPattern = sqlPatterns.some(pattern => pattern.test(value));
      return hasSQLPattern ? { sqlInjection: { value } } : null;
    };
  }

  /**
   * Validador de tipo de archivo permitido
   */
  static allowedFileTypes(allowedTypes: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const file = control.value as File;
      if (!file) return null;

      const fileType = file.type;
      const fileName = file.name;
      const fileExtension = fileName.split('.').pop()?.toLowerCase();

      // Validar por MIME type
      const isValidMimeType = allowedTypes.includes(fileType);
      
      // Validar por extensión (más seguro)
      const allowedExtensions = allowedTypes.map(type => {
        const parts = type.split('/');
        return parts[1];
      });
      const isValidExtension = fileExtension && allowedExtensions.includes(fileExtension);

      if (!isValidMimeType && !isValidExtension) {
        return {
          invalidFileType: {
            actualType: fileType,
            actualExtension: fileExtension,
            allowedTypes: allowedTypes
          }
        };
      }

      return null;
    };
  }

  /**
   * Validador de tamaño máximo de archivo
   */
  static maxFileSize(maxSizeInMB: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const file = control.value as File;
      if (!file) return null;

      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
      
      if (file.size > maxSizeInBytes) {
        return {
          maxFileSize: {
            actualSize: file.size,
            actualSizeMB: (file.size / 1024 / 1024).toFixed(2),
            maxSize: maxSizeInBytes,
            maxSizeMB: maxSizeInMB
          }
        };
      }

      return null;
    };
  }

  /**
   * Validador de email único (async)
   * Verifica en el backend si el email ya existe
   */
  static uniqueEmail(http: any): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null);
      }

      return of(control.value).pipe(
        delay(500), // Debounce
        map(email => {
          // Aquí harías la llamada HTTP real
          // return http.post('/api/auth/check-email', { email })
          
          // Por ahora simulamos
          const existingEmails = ['test@example.com', 'admin@example.com'];
          const exists = existingEmails.includes(email);
          
          return exists ? { emailTaken: { value: email } } : null;
        })
      );
    };
  }

  /**
   * Validador para confirmar contraseña
   */
  static passwordMatch(passwordField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.parent) return null;

      const password = control.parent.get(passwordField);
      const confirmPassword = control;

      if (!password || !confirmPassword) return null;

      if (confirmPassword.value === '') return null;

      if (password.value !== confirmPassword.value) {
        return { passwordMismatch: true };
      }

      return null;
    };
  }
}

