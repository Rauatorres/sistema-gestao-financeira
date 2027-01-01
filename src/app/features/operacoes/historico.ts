import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Api } from '../../core/api/api';
import { Operacao } from '../../shared/model/operacao';
import { Unsubscriber } from '../../shared/utils/unsubscriber';
import { OperacaoAdicionar } from '../../shared/model/operacao-adicionar';
import { OperacaoCriarResponseDto } from '../../shared/model/dto/operacao-criar-response-dto';
import { OperacaoDeletarResponseDto } from '../../shared/model/dto/operacao-deletar-response-dto';
import { OperacaoEditarResponseDto } from '../../shared/model/dto/operacao-editar-response-dto';

@Service()
export class Historico {
  private api = inject(Api);
  private destroyRef = inject(DestroyRef);
  private unsubscriber = inject(Unsubscriber);

  registros = signal<Operacao[]>([]);

  constructor() {
    const subscription = this.api.get<Operacao[]>('/operacao').subscribe({
      next: (res) => {
        this.registros.set(res);
      },
    });

    this.unsubscriber.config(this.destroyRef, subscription);
  }

  adicionar(operacao: OperacaoAdicionar) {
    const subscription = this.api.post<OperacaoCriarResponseDto>('/operacao', operacao).subscribe({
      next: (res) => {
        this.registros.update((registrosAntigo) => [...registrosAntigo, res.operacao]);
      },
      error: (error) => {
        // alert(error.message);
        alert(error.error.message);
      },
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  remover(operacaoId: number) {
    const subscription = this.api
      .delete<OperacaoDeletarResponseDto>('/operacao/' + operacaoId)
      .subscribe({
        next: (res) => {
          this.registros.update((registrosAntigo) =>
            registrosAntigo.filter((registro) => registro.id != res.operacaoId),
          );
        },
        error: (err) => {
          // alert(err.message + ' ' + err.error.message);
          alert(err.error.message);
        },
      });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  atualizar(operacaoId: number, novaOperacao: { titulo?: string; valor?: string }) {
    const subscription = this.api
      .patch<OperacaoEditarResponseDto>('/operacao/' + operacaoId, novaOperacao)
      .subscribe({
        next: (res) => {
          this.registros.update((registrosAntigos) =>
            registrosAntigos.map((registro) =>
              registro.id == res.operacao.id ? res.operacao : registro,
            ),
          );
        },
        error: (err) => {
          alert(err.error.message);
        },
      });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
