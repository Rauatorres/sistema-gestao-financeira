import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-usuarios-form-error-message',
  styleUrl: './usuarios-form-error-message.css',
  templateUrl: './usuarios-form-error-message.html',
})
export class UsuariosFormErrorMessage {
  validator = input.required<boolean>();
  message = input.required<string>();
}
