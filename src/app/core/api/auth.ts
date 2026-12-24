import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Configs } from './configs';
import { LoginResponseDTO } from '../../shared/model/login-response-dto';
import { tap } from 'rxjs';

@Service()
export class Auth {
  private httpClient = inject(HttpClient);
  private apiConfigs = inject(Configs);
  private url = this.apiConfigs.url;

  private jwtToken = signal<string | undefined>(undefined);

  get token() {
    return this.jwtToken();
  }

  login(nome: string, senha: string) {
    return this.httpClient
      .post<LoginResponseDTO>(this.url + 'usuario/login', {
        nome,
        senha,
      })
      .pipe(tap((response) => this.jwtToken.set(response.accessToken)));
  }
}
