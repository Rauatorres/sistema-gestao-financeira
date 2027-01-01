import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { Historico } from '../../../../operacoes/historico';
import { HistoricoRegistroActions } from './historico-registro-actions/historico-registro-actions';
import { MatIconModule } from '@angular/material/icon';
import { Registro } from '../../../../../shared/model/registro';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [HistoricoRegistroActions, MatIconModule, DecimalPipe],
  selector: 'li[app-historico-registro]',
  styleUrl: './historico-registro.css',
  templateUrl: './historico-registro.html',
  host: {
    '[class]': "'color-scheme-menu'",
  },
})
export class HistoricoRegistro {
  registro = input.required<Registro>();
  data = input.required<string>();

  private historicoService = inject(Historico);

  editarTituloInputElement = viewChild<ElementRef<HTMLInputElement>>('editarTitulo');
  editarValorInputElement = viewChild<ElementRef<HTMLInputElement>>('editarValor');

  isHidden = signal<boolean>(true);
  modo = signal<'visualizar' | 'editar'>('visualizar');
  tituloModoEditar = signal(false);

  mudarModo() {
    this.modo() == 'editar' ? this.modo.set('visualizar') : this.modo.set('editar');
  }

  mudarExibicao() {
    if (this.modo() == 'editar') {
      this.modo.set('visualizar');
    }
    this.isHidden.update((value) => !value);
  }

  private deletar() {
    const confirmarDeletar = confirm(
      "Você realmente deseja excluir a operação '" + this.registro().titulo + ' ?',
    );
    if (confirmarDeletar) {
      this.historicoService.remover(this.registro().id);
    }
  }

  private salvar() {
    const titulo = this.editarTituloInputElement()?.nativeElement.value!;
    const valor = this.editarValorInputElement()?.nativeElement.value!;

    if (titulo != '' || valor != '') {
      const confirmarSalvar = confirm(
        `
          Confirmar alterações:  
          ${titulo != '' ? `novo título: ${titulo}` : ''}
          ${valor != '' ? `novo valor: ${valor}` : ''}
          `,
      );
      if (confirmarSalvar) {
        this.historicoService.atualizar(this.registro().id, {
          titulo: titulo != '' ? titulo : undefined,
          valor: valor != '' ? valor : undefined,
        });
        this.modo.set('visualizar');
      }
    } else {
      this.modo.set('visualizar');
    }
  }

  executarAcao(acao: 'salvar' | 'excluir') {
    if (acao == 'salvar') {
      this.salvar();
    } else {
      this.deletar();
    }
  }
}
