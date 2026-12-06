import { Component, effect, input, signal } from '@angular/core';

// Toast. Cada objeto novo recebido em "mensagem" mostra o aviso por 2,6 s.
@Component({
  selector: 'app-aviso',
  template: `
    <p class="toast" [class.is-visible]="visivel()" role="status" aria-live="polite">
      {{ mensagem()?.texto }}
    </p>
  `,
})
export class Aviso {
  readonly mensagem = input<{ texto: string } | null>(null);
  protected readonly visivel = signal(false);

  constructor() {
    effect((onCleanup) => {
      if (!this.mensagem()) return;
      this.visivel.set(true);
      const timer = setTimeout(() => this.visivel.set(false), 2600);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
