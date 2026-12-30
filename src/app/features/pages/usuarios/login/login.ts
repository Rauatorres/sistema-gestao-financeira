import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RedirectCommand, Router, RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Input } from '../../../../shared/ui/components/input/input';
import { InvalidMessage } from '../../../../shared/ui/directives/invalid-message';
import { Auth } from '../../../../core/api/auth';
import { UsuariosForm } from '../components/usuarios-form/usuarios-form';
import { UsuariosFormInputWithIcon } from '../components/usuarios-form/usuarios-form-input-field/usuarios-form-input-with-icon/usuarios-form-input-with-icon';
import { UsuariosFormErrorMessage } from '../components/usuarios-form/usuarios-form-input-field/usuarios-form-error-message/usuarios-form-error-message';
import { UsuariosFormInputLabel } from '../components/usuarios-form/usuarios-form-input-field/usuarios-form-input-label/usuarios-form-input-label';
import { UsuariosFormInputField } from '../components/usuarios-form/usuarios-form-input-field/usuarios-form-input-field';

@Component({
  imports: [
    RouterLink,
    MatIcon,
    ReactiveFormsModule,
    Input,
    InvalidMessage,
    UsuariosForm,
    UsuariosFormInputWithIcon,
    UsuariosFormErrorMessage,
    UsuariosFormInputLabel,
    UsuariosFormInputField,
  ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  errorMsg = signal<string>('');

  form = new FormGroup({
    nome: new FormControl('', {
      validators: [Validators.required],
    }),
    senha: new FormControl('', {
      validators: [Validators.required],
    }),
  });

  get isNomeInvalido() {
    return (
      this.form.controls.nome.invalid &&
      this.form.controls.nome.touched &&
      this.form.controls.nome.dirty
    );
  }

  get isSenhaInvalida() {
    return (
      this.form.controls.senha.invalid &&
      this.form.controls.senha.touched &&
      this.form.controls.senha.dirty
    );
  }

  onSubmit() {
    if (this.form.valid) {
      const nome = this.form.controls.nome.value!;
      const senha = this.form.controls.senha.value!;

      const subscription = this.auth.login(nome, senha).subscribe({
        complete: () => {
          this.router.navigate(['/home']);
        },
        error: (error) => {
          console.log(error);
          this.errorMsg.set(error.error.message);
        },
      });
      this.destroyRef.onDestroy(() => subscription.unsubscribe());
    }
  }
}
