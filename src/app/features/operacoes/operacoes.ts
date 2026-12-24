import { inject, Service } from '@angular/core';
import { Saldo } from './saldo';
import { HistoricoDia } from './historico-dia';
import { Operacao } from '../../shared/model/operacao';

@Service()
export class Operacoes {
  saldo = inject(Saldo);
  historicoDia = inject(HistoricoDia);

  darEntrada(operacao: { valor: number; titulo: string }) {
    // this.saldo.adicionar(operacao.valor);
    this.historicoDia.adicionar({
      id: crypto.randomUUID(),
      titulo: operacao.titulo,
      valor: operacao.valor,
    });
  }

  reverter(operacao: Operacao) {
    // this.saldo.adicionar(-operacao.valor);
    this.historicoDia.remover(operacao.id);
  }
}
