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
import { HistoricoDiaRegistroActionArea } from './historico-dia-registro-action-area/historico-dia-registro-action-area';
// import { OperadorSaldo } from '../../../../../operacoes/operador-saldo';

@Component({
  imports: [BotaoDeletar, ValorOperacaoPipe, MatIconModule, HistoricoDiaRegistroActionArea],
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

  private historicoService = inject(Historico);
  private registroDataString = computed(() => this.registro().data);

  editarTituloInputElement = viewChild<ElementRef<HTMLInputElement>>('editarTitulo');

  modo = signal<'visualizar' | 'editar'>('visualizar');
  isTituloOperacaoHover = signal(false);
  tituloModoEditar = signal(false);

  get horario() {
    const data = new Date(this.registroDataString()!);
    return `${data.getHours()}:${data.getMinutes()}`;
  }

  mudarModo() {
    this.modo() == 'editar' ? this.modo.set('visualizar') : this.modo.set('editar');
  }

  private deletar() {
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

  private salvarTitulo() {
    // this.tituloModoEditar.set(false);
    this.historicoService.atualizar(this.registro().id, {
      titulo: this.editarTituloInputElement()?.nativeElement.value!,
    });
  }

  executarAcao(acao: 'salvar' | 'excluir') {
    if (acao == 'salvar') {
      this.historicoService.atualizar(this.registro().id, {
        titulo: this.editarTituloInputElement()?.nativeElement.value!,
      });
    } else {
      const confirmarDeletar = confirm(
        "Você realmente deseja excluir a operação '" + this.registro().titulo + ' ?',
      );
      if (confirmarDeletar) {
        // this.onDeletar.emit(this.registro());
        this.historicoService.remover(this.registro().id);
      }
    }
  }
}
