import { inject, Service } from '@angular/core';
import { Saldo } from './saldo';
import { Operacao } from '../../shared/model/operacao';
import { Historico } from './historico';

@Service()
export class Operacoes {
  saldo = inject(Saldo);
  // historico = inject(historico);
  private historico = inject(Historico);

  darEntrada(operacao: { valor: number; titulo: string }) {
    // this.saldo.adicionar(operacao.valor);
    this.historico.adicionar({
      titulo: operacao.titulo,
      valor: operacao.valor,
    });
  }

  reverter(operacao: Operacao) {
    // this.saldo.adicionar(-operacao.valor);
    this.historico.remover(operacao.id);
  }
}
