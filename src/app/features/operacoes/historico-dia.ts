import { DestroyRef, inject, Service, signal } from '@angular/core';
import { OperacaoDia } from '../../shared/model/operacao-dia';
import { Auth } from '../../core/api/auth';
import { Api } from '../../core/api/api';
import { Unsubscriber } from '../../shared/utils/unsubscriber';
import { OperacaoCriarResponseDto } from '../../shared/model/operacao-criar-response-dto';

@Service()
export class HistoricoDia {
  private api = inject(Api);
  private destroyRef = inject(DestroyRef);
  private unsubscriber = inject(Unsubscriber);

  operacoes = signal<OperacaoDia[]>([]);

  constructor() {
    const subscription = this.api.get<OperacaoDia[]>('operacao').subscribe({
      next: (res) => {
        this.operacoes.set(res);
      },
    });

    this.unsubscriber.config(this.destroyRef, subscription);
  }

  adicionar(operacao: OperacaoDia) {
    // console.log(operacao.valor);
    const subscription = this.api.post<OperacaoCriarResponseDto>('operacao', operacao).subscribe({
      next: (response) => {
        this.operacoes.update((operacoesAtuais) => [...operacoesAtuais, response.operacao]);
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      },
    });

    this.unsubscriber.config(this.destroyRef, subscription);
  }

  remover(id: string) {
    this.operacoes.update((operacoesAtuais) =>
      operacoesAtuais.filter((operacao) => operacao.id != id),
    );
  }

  atualizar(id: string, titulo: string) {
    this.operacoes.update((operacoesAtuais) =>
      operacoesAtuais.map((operacao) => {
        if (operacao.id == id) {
          return { ...operacao, titulo };
        }
        return operacao;
      }),
    );
  }
}
