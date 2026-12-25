import { DestroyRef, effect, inject, OnInit, Service, signal } from '@angular/core';
import { Api } from '../../core/api/api';
import { Operacao } from '../../shared/model/operacao';
import { Unsubscriber } from '../../shared/utils/unsubscriber';

@Service()
export class RegistrosHistorico {
  private api = inject(Api);
  private destroyRef = inject(DestroyRef);
  private unsubscriber = inject(Unsubscriber);

  registros = signal<Operacao[]>([]);

  constructor() {
    const subscription = this.api.get<Operacao[]>('/operacao').subscribe({
      next: (res) => {
        this.registros.set(res);
      },
    });

    this.unsubscriber.config(this.destroyRef, subscription);
  }
}
