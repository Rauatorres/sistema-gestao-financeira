import { Component, inject, signal } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
} from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { InvalidMessage } from '../../../../shared/ui/directives/invalid-message';
import { Input } from '../../../../shared/ui/components/input/input';
import { Router, RouterLink } from '@angular/router';
import { CadastrarService } from '../../../usuario/cadastrar-service';
import { UsuariosForm } from '../components/usuarios-form/usuarios-form';
import { Auth } from '../../../../core/api/auth';
import { InputField } from '../../../../shared/model/input-field';
import { InputFieldGroup } from '../../../../shared/model/input-field-group';

@Component({
  imports: [RouterLink, MatIcon, ReactiveFormsModule, Input, InvalidMessage, UsuariosForm],
  selector: 'app-cadastrar',
  styleUrl: './cadastrar.css',
  templateUrl: './cadastrar.html',
})
export class Cadastrar {
  private cadastrarService = inject(CadastrarService);
  private router = inject(Router);
  private auth = inject(Auth);
  errorMsg = signal<string>('');

  form = new FormGroup({
    nome: new FormControl('', {
      validators: [Validators.required],
    }),
    senhaGroup: new FormGroup(
      {
        senha: new FormControl('', {
          validators: [Validators.required, Validators.minLength(6)],
        }),
        confirmarSenha: new FormControl('', {
          validators: [Validators.required],
        }),
      },
      {
        validators: [this.confirmarSenha('senha', 'confirmarSenha')],
      },
    ),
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
      this.form.controls.senhaGroup.controls.senha.invalid &&
      this.form.controls.senhaGroup.controls.senha.touched &&
      this.form.controls.senhaGroup.controls.senha.dirty
    );
  }

  get isConfirmarSenhaInvalido() {
    const senhaGroup = this.form.controls.senhaGroup;
    const confirmarSenha = senhaGroup.controls.confirmarSenha;

    return (
      confirmarSenha.dirty && confirmarSenha.touched && senhaGroup.hasError('confirmarSenhaIsValid')
    );
  }

  inputFields: (InputField | InputFieldGroup)[] = [
    {
      nome: 'nome',
      type: 'text',
      titulo: 'Nome de usuário',
      validator: () => this.isNomeInvalido,
      errorMessage: `O campo 'Nome' não pode estar vazio`,
      placeholder: 'Nome',
    },
    {
      formGroupName: 'senhaGroup',
      controls: [
        {
          nome: 'senha',
          type: 'password',
          titulo: 'Senha',
          validator: () => this.isSenhaInvalida,
          errorMessage: `O campo 'Senha' tem que ter mais do que 6 caracteres`,
          placeholder: 'Senha',
        },
        {
          nome: 'confirmarSenha',
          type: 'password',
          titulo: 'Confirmar senha',
          validator: () => this.isConfirmarSenhaInvalido,
          errorMessage: `As duas senhas tem que ser iguais`,
          placeholder: 'Senha',
        },
      ],
    },
  ];

  cadastrarButton = {
    text: 'Cadastrar',
    valid: () => this.form.valid,
  };

  voltarParaLoginButton = {
    text: 'Voltar para login',
    url: '/',
  };

  onSubmit() {
    this.cadastrarService
      .cadastrar(
        this.form.controls.nome.value!,
        this.form.controls.senhaGroup.controls.senha.value!,
      )
      .subscribe({
        next: (res) => {
          alert(res.message);
          this.auth
            .login(
              this.form.controls.nome.value!,
              this.form.controls.senhaGroup.controls.senha.value!,
            )
            .subscribe({
              complete: () => {
                this.router.navigate(['/home']);
              },
              error: (error) => {
                console.log(error);
                this.errorMsg.set(error.error.message);
              },
            });
        },
        error: (error) => {
          this.errorMsg.set(error.error.message);
        },
      });
  }

  // private confirmarSenha(controlName1: string, controleName2: string) {
  //   return (control: AbstractControl) => {
  //     if (control.get(controlName1)?.value == control.get(controleName2)?.value) {
  //       return null;
  //     } else {
  //       return { confirmarSenhaIsValid: true };
  //     }
  //   };
  // }

  private confirmarSenha(controlName1: string, controleName2: string) {
    return (control: AbstractControl) => {
      const senha = control.get(controlName1)?.value;
      const confirmarSenha = control.get(controleName2)?.value;

      // Não compara enquanto algum dos campos estiver vazio
      if (!senha || !confirmarSenha) {
        return null;
      }

      // Só retorna erro quando as senhas forem diferentes
      return senha === confirmarSenha ? null : { confirmarSenhaIsValid: true };
    };
  }
}
