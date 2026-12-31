import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
  ViewChild,
} from '@angular/core';
import { Operacao } from '../../../../../../shared/model/operacao';
import { BotaoDeletar } from '../../../../../../shared/ui/components/botao-deletar/botao-deletar';
import { ValorOperacaoPipe } from '../../../../../../shared/pipes/valor-operacao-pipe';
import { HistoricoDia } from '../../../../../operacoes/historico-dia';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { Historico } from '../../../../../operacoes/historico';
// import { OperadorSaldo } from '../../../../../operacoes/operador-saldo';

@Component({
  imports: [BotaoDeletar, ValorOperacaoPipe, MatIconModule],
  selector: 'li[app-historico-dia-registro]',
  styleUrl: './historico-dia-registro.css',
  templateUrl: './historico-dia-registro.html',
  host: {
    '[class]': "this.tituloModoEditar() ? 'modo-editar' : ''",
  },
})
export class HistoricoDiaRegistro {
  registro = input.required<Operacao>();
  onDeletar = output<Operacao>();
  tituloModoEditar = signal(false);
  editarTituloInputElement = viewChild<ElementRef<HTMLInputElement>>('editarTitulo');
  historicoService = inject(Historico);
  historicoDiaService = inject(HistoricoDia);
  isTituloOperacaoHover = signal(false);

  private registroDataString = computed(() => this.registro().data);

  get horario() {
    const data = new Date(this.registroDataString()!);
    return `${data.getHours()}:${data.getMinutes()}`;
  }

  deletar() {
    const confirmarDeletar = confirm(
      "Você realmente deseja excluir a operação '" + this.registro().titulo + ' ?',
    );
    if (confirmarDeletar) {
      // this.onDeletar.emit(this.registro());
      this.historicoService.remover(this.registro().id);
    }
  }

  editarTitulo() {
    this.tituloModoEditar.set(true);
    setTimeout(() => {
      this.editarTituloInputElement()?.nativeElement.focus();
    });
  }

  salvarTitulo() {
    this.tituloModoEditar.set(false);
    this.historicoService.atualizar(this.registro().id, {
      titulo: this.editarTituloInputElement()?.nativeElement.value!,
    });
  }
}
