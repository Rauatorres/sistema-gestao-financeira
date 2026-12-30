import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatIcon],
  selector: 'app-usuarios-form-input-with-icon',
  styleUrl: './usuarios-form-input-with-icon.css',
  templateUrl: './usuarios-form-input-with-icon.html',
})
export class UsuariosFormInputWithIcon {
  icon = input.required<string>();
}
