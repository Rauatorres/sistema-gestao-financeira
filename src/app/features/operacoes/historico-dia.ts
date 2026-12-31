import { DestroyRef, effect, inject, Service, signal } from '@angular/core';
import { Operacao } from '../../shared/model/operacao';
import { Api } from '../../core/api/api';
import { Unsubscriber } from '../../shared/utils/unsubscriber';
import { OperacaoCriarResponseDto } from '../../shared/model/operacao-criar-response-dto';
import { OperacaoDeletarResponseDto } from '../../shared/model/operacao-deletar-response-dto';
import { OperacaoEditarResponseDto } from '../../shared/model/operacao-editar-response-dto';
import { RegistrosHistorico } from './registros-historico';
import { Historico } from './historico';

@Service()
export class HistoricoDia {
  private api = inject(Api);
  private destroyRef = inject(DestroyRef);
  private unsubscriber = inject(Unsubscriber);
  // private registrosHistorico = inject(RegistrosHistorico);
  private historico = inject(Historico);

  operacoesDeHoje = signal<Operacao[]>([]);

  constructor() {
    effect(() => {
      // console.log('testando criação de historico');
      const hojeDate = new Date();
      const hoje = `${hojeDate.getFullYear()}-${hojeDate.getMonth()}-${hojeDate.getDate()}`;

      this.operacoesDeHoje.set([]);
      for (let registro of this.historico.registros()) {
        const dataRegistroDate = new Date(registro.data!);
        const dataRegistro = `${dataRegistroDate.getFullYear()}-${dataRegistroDate.getMonth()}-${dataRegistroDate.getDate()}`;

        if (hoje == dataRegistro) {
          this.operacoesDeHoje.update((operacoesExistentes) => [...operacoesExistentes, registro]);
        }
      }
    });
  }

  // adicionar(operacao: Operacao) {
  //   // console.log(operacao.valor);
  //   const subscription = this.api.post<OperacaoCriarResponseDto>('/operacao', operacao).subscribe({
  //     next: (response) => {
  //       this.operacoes.update((operacoesAtuais) => [...operacoesAtuais, response.operacao]);
  //       console.log(response.message);
  //     },
  //     error: (error) => {
  //       console.log(error);
  //     },
  //   });

  //   this.unsubscriber.config(this.destroyRef, subscription);
  // }

  // remover(id: string) {
  //   const subscription = this.api.delete<OperacaoDeletarResponseDto>(`/operacao/${id}`).subscribe({
  //     next: (res) => {
  //       this.operacoes.update((operacoesAtuais) =>
  //         operacoesAtuais.filter((operacao) => operacao.id != res.operacaoId.toString()),
  //       );
  //       console.log(res.message);
  //     },
  //     error: (error) => {
  //       console.log(error);
  //     },
  //   });

  //   this.unsubscriber.config(this.destroyRef, subscription);
  // }

  // atualizar(id: string, titulo: string) {
  //   const subscription = this.api
  //     .patch<OperacaoEditarResponseDto>(`operacao/${id}`, { titulo })
  //     .subscribe({
  //       next: (res) => {
  //         this.operacoes.update((operacoesAtuais) =>
  //           operacoesAtuais.map((operacao) => {
  //             if (operacao.id == res.operacao.id) {
  //               const novoTitulo = res.operacao.titulo;
  //               return { ...operacao, titulo: novoTitulo };
  //             }
  //             return operacao;
  //           }),
  //         );
  //         console.log(res.message);
  //       },
  //       error: (error) => {
  //         console.log(error);
  //       },
  //     });

  //   this.unsubscriber.config(this.destroyRef, subscription);
  // }
}
