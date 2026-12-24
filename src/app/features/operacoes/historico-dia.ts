import { DestroyRef, inject, Service, signal } from '@angular/core';
import { OperacaoDia } from '../../shared/model/operacao-dia';
import { Api } from '../../core/api/api';
import { Unsubscriber } from '../../shared/utils/unsubscriber';
import { OperacaoCriarResponseDto } from '../../shared/model/operacao-criar-response-dto';
import { OperacaoDeletarResponseDto } from '../../shared/model/operacao-deletar-response-dto';
import { OperacaoEditarResponseDto } from '../../shared/model/operacao-editar-response-dto';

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
        console.log(response.message);
      },
      error: (error) => {
        console.log(error);
      },
    });

    this.unsubscriber.config(this.destroyRef, subscription);
  }

  remover(id: string) {
    const subscription = this.api.delete<OperacaoDeletarResponseDto>(`operacao/${id}`).subscribe({
      next: (res) => {
        this.operacoes.update((operacoesAtuais) =>
          operacoesAtuais.filter((operacao) => operacao.id != res.operacaoId.toString()),
        );
        console.log(res.message);
      },
      error: (error) => {
        console.log(error);
      },
    });

    this.unsubscriber.config(this.destroyRef, subscription);
  }

  atualizar(id: string, titulo: string) {
    const subscription = this.api
      .patch<OperacaoEditarResponseDto>(`operacao/${id}`, { titulo })
      .subscribe({
        next: (res) => {
          this.operacoes.update((operacoesAtuais) =>
            operacoesAtuais.map((operacao) => {
              if (operacao.id == res.operacao.id) {
                const novoTitulo = res.operacao.titulo;
                return { ...operacao, titulo: novoTitulo };
              }
              return operacao;
            }),
          );
          console.log(res.message);
        },
        error: (error) => {
          console.log(error);
        },
      });

    this.unsubscriber.config(this.destroyRef, subscription);
  }
}
