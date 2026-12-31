import { Component, effect, inject, signal } from '@angular/core';
import { Operacao } from '../../../../../shared/model/operacao';
import { Historico } from '../../../../operacoes/historico';
import { HistoricoRegistro } from '../historico-registro/historico-registro';
import { ExtractTimeFromDateStringPipe } from '../../../../../shared/pipes/extract-time-from-date-string-pipe';

@Component({
  imports: [HistoricoRegistro, ExtractTimeFromDateStringPipe],
  selector: 'div[app-historico-dia]',
  styleUrl: './historico-dia.css',
  templateUrl: './historico-dia.html',
})
export class HistoricoDia {
  private historico = inject(Historico);

  operacoesDeHoje = signal<Operacao[]>([]);

  constructor() {
    effect(() => {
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
}
