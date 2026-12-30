import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'label[app-usuarios-form-input-label]',
  styleUrl: './usuarios-form-input-label.css',
  templateUrl: './usuarios-form-input-label.html',
})
export class UsuariosFormInputLabel {
  titulo = input.required<string>();
}
