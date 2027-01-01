import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../../core/api/auth';
import { UsuariosForm } from '../components/usuarios-form/usuarios-form';
import { InputField } from '../../../../shared/model/input-field';
import { Footer } from '../components/footer/footer';

@Component({
  imports: [ReactiveFormsModule, UsuariosForm, Footer],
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

  inputFields: InputField[] = [
    {
      nome: 'nome',
      type: 'text',
      validator: () => this.isNomeInvalido,
      titulo: 'Nome de usuário',
      errorMessage: `O campo 'Nome' não pode estar vazio`,
      placeholder: 'Nome',
      icon: 'person',
    },
    {
      nome: 'senha',
      type: 'password',
      titulo: 'Senha',
      validator: () => this.isSenhaInvalida,
      errorMessage: `O campo 'Senha' não pode estar vazio`,
      placeholder: 'Senha',
      icon: 'lock',
    },
  ];

  loginButton = {
    text: 'Login',
    valid: () => this.form.valid,
  };

  cadastrarButton = {
    text: 'Cadastrar',
    url: '/cadastrar',
  };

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
