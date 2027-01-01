import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Configs } from './configs';
import { LoginResponseDTO } from '../../shared/model/dto/login-response-dto';
import { catchError, tap } from 'rxjs';
import { Unsubscriber } from '../../shared/utils/unsubscriber';
import { Usuario } from '../../shared/model/usuario';
import { Router } from '@angular/router';

@Service()
export class Auth {
  private httpClient = inject(HttpClient);
  private apiConfigs = inject(Configs);
  private url = this.apiConfigs.url;
  private usuario = signal<Usuario | undefined>(undefined);
  private destroyRef = inject(DestroyRef);
  private unsubscriber = inject(Unsubscriber);
  private router = inject(Router);

  login(nome: string, senha: string) {
    return this.httpClient
      .post<LoginResponseDTO>(
        this.url + '/usuario/login',
        {
          nome,
          senha,
        },
        {
          withCredentials: true,
        },
      )
      .pipe(
        tap((res) => {
          this.usuario.set(res.usuario);
        }),
      );
  }

  autenticar() {
    return this.httpClient
      .get<Usuario>(this.url + '/usuario/me', { withCredentials: true })
      .pipe(tap((res) => this.usuario.set(res)));
  }

  logout() {
    const subscription = this.httpClient
      .post(this.url + '/usuario/logout', {}, { withCredentials: true })
      .subscribe({
        error: (error) => console.log(error),
        complete: () => {
          localStorage.removeItem('token');
          this.usuario.set(undefined);
          this.router.navigate(['/']);
        },
      });

    this.unsubscriber.config(this.destroyRef, subscription);
  }
}
