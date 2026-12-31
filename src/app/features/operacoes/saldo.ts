import { computed, DestroyRef, inject, Service, signal } from '@angular/core';
import { Api } from '../../core/api/api';
import { Unsubscriber } from '../../shared/utils/unsubscriber';
import { RegistrosHistorico } from './registros-historico';
import { Historico } from './historico';

@Service()
export class Saldo {
  private historico = inject(Historico);

  saldo = computed(() => {
    let soma = 0;
    for (let registro of this.historico.registros()) {
      soma += registro.valor;
    }
    return soma;
  });

  // adicionar(valor: number) {
  //   this.saldo.set(this.saldo() + valor);
  // }
}
