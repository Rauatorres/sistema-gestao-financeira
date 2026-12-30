import { Component, inject, input } from '@angular/core';
import { ControlContainer, ReactiveFormsModule } from '@angular/forms';
import { UsuariosFormInputLabel } from './usuarios-form-input-label/usuarios-form-input-label';
import { UsuariosFormInputWithIcon } from './usuarios-form-input-with-icon/usuarios-form-input-with-icon';
import { UsuariosFormErrorMessage } from './usuarios-form-error-message/usuarios-form-error-message';

@Component({
  imports: [
    UsuariosFormInputLabel,
    UsuariosFormInputWithIcon,
    UsuariosFormErrorMessage,
    ReactiveFormsModule,
  ],
  selector: 'app-usuarios-form-input-field',
  styleUrl: './usuarios-form-input-field.css',
  templateUrl: './usuarios-form-input-field.html',
  viewProviders: [
    {
      provide: ControlContainer,
      useFactory: () => inject(ControlContainer, { skipSelf: true }),
    },
  ],
})
export class UsuariosFormInputField {
  nome = input.required<string>();
  type = input.required<'text' | 'password'>();
  titulo = input.required<string>();
  validator = input.required<boolean>();
  errorMessage = input.required<string>();
  placeholder = input.required<string>();
  icon = input<string>();
}
