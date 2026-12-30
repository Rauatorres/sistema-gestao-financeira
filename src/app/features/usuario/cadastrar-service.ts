import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Configs } from '../../core/api/configs';

@Service()
export class CadastrarService {
  private http = inject(HttpClient);
  private apiConfigs = inject(Configs);
  private url = this.apiConfigs.url;

  cadastrar(nome: string, senha: string) {
    return this.http.post<{ message: string }>(this.url + '/usuario/cadastrar', { nome, senha });
    // .subscribe({
    //   error: (err) => {
    //     console.log(err);
    //   },
    //   next: (res) => {
    //     console.log(res.message);
    //   },
    // });
  }
}
