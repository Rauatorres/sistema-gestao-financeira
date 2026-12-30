import { Component, inject, input } from '@angular/core';
import { ControlContainer, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';
import { UsuariosFormInputLabel } from './usuarios-form-input-label/usuarios-form-input-label';
import { UsuariosFormInputWithIcon } from './usuarios-form-input-with-icon/usuarios-form-input-with-icon';
import { UsuariosFormErrorMessage } from './usuarios-form-error-message/usuarios-form-error-message';
import { InputField } from '../../../../../../shared/model/input-field';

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
      useExisting: FormGroupDirective,
      useFactory: () => inject(ControlContainer, { skipSelf: true }),
    },
  ],
})
export class UsuariosFormInputField {
  field = input.required<InputField>();
}
