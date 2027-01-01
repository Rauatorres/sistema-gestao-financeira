import { Component, computed, inject, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Input } from '../../../../shared/ui/components/input/input';
import { Historico as RegistrosHistorico } from '../../../operacoes/historico';
import { DateToStringPipe } from '../../../../shared/pipes/date-to-string-pipe';
import { FormsModule } from '@angular/forms';
import { ValorOperacaoPipe } from '../../../../shared/pipes/valor-operacao-pipe';
import stringToDateUtil from '../../../../shared/utils/stringToDate';
import { HistoricoRegistro } from '../components/historico-registro/historico-registro';
import formatWithLeadingZero from '../../../../shared/utils/formatWithLeadingZero';

@Component({
  imports: [MatIcon, Input, DateToStringPipe, FormsModule, ValorOperacaoPipe, HistoricoRegistro],
  selector: 'app-historico',
  styleUrl: './historico.css',
  templateUrl: './historico.html',
})
export class Historico {
  private registrosHistoricoService = inject(RegistrosHistorico);
  registros = computed(() => this.registrosHistoricoService.registros());
  private date = new Date();
  dataSelecionada = signal({
    dia: '',
    mes: '',
    ano: '',
  });
  placeholder = {
    dia: this.date.getDate().toString(),
    mes: (this.date.getMonth() + 1).toString(),
    ano: this.date.getFullYear().toString(),
  };
  // filtro = signal<'tudo' | 'dia' | 'mes'>('tudo');

  stringToDate(string: string) {
    return stringToDateUtil(string);
  }

  formatRegistroDateTime(dateString: string) {
    const date = new Date(dateString);

    return `${formatWithLeadingZero(date.getDate())}/${formatWithLeadingZero(date.getMonth() + 1)}/${date.getFullYear()} às ${formatWithLeadingZero(date.getHours())}:${formatWithLeadingZero(date.getMinutes())}`;
  }

  mostrarRegistros() {
    console.log(this.registrosFiltrados());
    console.log(this.registros());
  }

  get registrosFiltrados() {
    return computed(() =>
      this.registros().filter((registro) => {
        const data = new Date(registro.data!);

        if (this.dataSelecionada().ano != '' && this.dataSelecionada().ano != null) {
          if (this.dataSelecionada().mes != '' && this.dataSelecionada().mes != null) {
            if (this.dataSelecionada().dia != '' && this.dataSelecionada().dia != null) {
              return (
                data.getFullYear().toString() == this.dataSelecionada().ano &&
                (data.getMonth() + 1).toString() == this.dataSelecionada().mes &&
                data.getDate().toString() == this.dataSelecionada().dia
              );
            }

            return (
              data.getFullYear().toString() == this.dataSelecionada().ano &&
              (data.getMonth() + 1).toString() == this.dataSelecionada().mes
            );
          }

          return data.getFullYear().toString() == this.dataSelecionada().ano;
        } else {
          return this.registros;
        }
      }),
    );
  }

  aoDigitarDia(event: Event) {
    const input = event.target as HTMLInputElement;
    const valor = input.value;

    if (valor != '' && Number(valor) < 1) {
      input.value = '1';
    }

    if (Number(valor) > 31) {
      input.value = '31';
    }

    this.dataSelecionada.update((current) => ({ ...current, dia: valor }));
  }

  aoDigitarMes(event: Event) {
    const input = event.target as HTMLInputElement;
    const valor = input.value;

    if (valor !== '' && Number(valor) < 1) {
      this.dataSelecionada.update((current) => ({ ...current, mes: '1' }));

      input.value = '1';
      return;
    }

    if (Number(valor) > 12) {
      this.dataSelecionada.update((current) => ({ ...current, mes: '12' }));

      input.value = '12';
      return;
    }

    this.dataSelecionada.update((current) => ({ ...current, mes: valor }));
  }

  // filtrar(valor: 'tudo' | 'dia' | 'mes') {
  //   this.filtro.set(valor);
  // }
}
