import { Component, input, output } from '@angular/core';

type BotaoAcao = {
  texto: string;
  action: () => void;
};

@Component({
  imports: [],
  selector: 'app-historico-registro-actions',
  styleUrl: './historico-registro-actions.css',
  templateUrl: './historico-registro-actions.html',
})
export class HistoricoRegistroActions {
  modo = input.required<'visualizar' | 'editar'>();
  mudarModo = output();
  mandarAcao = output<'salvar' | 'excluir'>();

  get estiloBotao2() {
    if (this.modo() == 'visualizar') {
      return 'negative-button';
    } else {
      return 'negative-button-outline';
    }
  }

  get conteudo(): { botoes: { botao1: BotaoAcao; botao2: BotaoAcao } } {
    if (this.modo() == 'visualizar') {
      return {
        botoes: {
          botao1: {
            texto: 'Editar',
            action: () => {
              this.mudarModo.emit();
            },
          },
          botao2: {
            texto: 'Excluir',
            action: () => {
              this.mandarAcao.emit('excluir');
            },
          },
        },
      };
    } else {
      return {
        botoes: {
          botao1: {
            texto: 'Salvar',
            action: () => {
              this.mandarAcao.emit('salvar');
            },
          },
          botao2: {
            texto: 'Cancelar',
            action: () => {
              this.mudarModo.emit();
            },
          },
        },
      };
    }
  }
}
