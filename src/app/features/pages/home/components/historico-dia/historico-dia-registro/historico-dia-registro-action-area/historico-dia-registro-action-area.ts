import { Component, input, output } from '@angular/core';

type BotaoAcao = {
  texto: string;
  action: () => void;
};

@Component({
  imports: [],
  selector: 'app-historico-dia-registro-action-area',
  styleUrl: './historico-dia-registro-action-area.css',
  templateUrl: './historico-dia-registro-action-area.html',
})
export class HistoricoDiaRegistroActionArea {
  modo = input.required<'visualizar' | 'editar'>();
  mudarModo = output();
  mandarAcao = output<'salvar' | 'excluir'>();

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
              this.mudarModo.emit();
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
