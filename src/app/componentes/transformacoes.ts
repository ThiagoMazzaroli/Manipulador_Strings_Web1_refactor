import { Component, input, output } from '@angular/core';
import { Transformacao } from '../string-utils';

@Component({
  selector: 'app-transformacoes',
  template: `
    <h2 class="group-title" id="titulo-transformacoes">Transformar</h2>
    <div class="actions" role="group" aria-labelledby="titulo-transformacoes">
      @for (t of lista(); track t.rotulo) {
        <button type="button" class="btn" (click)="escolher.emit(t)">{{ t.rotulo }}</button>
      }
    </div>
  `,
})
export class Transformacoes {
  readonly lista = input.required<Transformacao[]>();
  readonly escolher = output<Transformacao>();
}
