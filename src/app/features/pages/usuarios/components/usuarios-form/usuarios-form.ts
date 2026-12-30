import { Component, input, output } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  imports: [],
  selector: 'form[app-usuarios-form]',
  styleUrl: './usuarios-form.css',
  templateUrl: './usuarios-form.html',
})
export class UsuariosForm {
  titulo = input.required<string>();
}
