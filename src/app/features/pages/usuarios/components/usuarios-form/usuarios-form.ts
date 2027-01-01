import { Component, input } from '@angular/core';
import { InputField } from '../../../../../shared/model/input-field';
import { UsuariosFormInputField } from './usuarios-form-input-field/usuarios-form-input-field';
import { RouterLink } from '@angular/router';
import { InputFieldGroup } from '../../../../../shared/model/input-field-group';
import { ControlContainer, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';
import { UsuariosFormErrorMessage } from './usuarios-form-input-field/usuarios-form-error-message/usuarios-form-error-message';

@Component({
  imports: [UsuariosFormInputField, RouterLink, ReactiveFormsModule, UsuariosFormErrorMessage],
  selector: 'form[app-usuarios-form]',
  styleUrl: './usuarios-form.css',
  templateUrl: './usuarios-form.html',
  viewProviders: [
    {
      provide: ControlContainer,
      useExisting: FormGroupDirective,
    },
  ],
})
export class UsuariosForm {
  titulo = input.required<string>();
  inputFields = input.required<(InputField | InputFieldGroup)[]>();
  submitButton = input.required<{ text: string; valid: () => boolean }>();
  redirectButton = input.required<{ text: string; url: string }>();
  submitFailedMessage = input.required<string>();

  tracker(inputField: InputField | InputFieldGroup): string {
    if ('nome' in inputField) {
      return inputField.nome;
    } else {
      return inputField.formGroupName;
    }
  }
}
