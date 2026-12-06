import { Component, input } from '@angular/core';
import { Contagem } from '../string-utils';

@Component({
  selector: 'app-estatisticas',
  template: `
    <dl class="stats" aria-label="Contagem do texto">
      <div class="stat"><dt>Caracteres</dt><dd>{{ formatar(valores().caracteres) }}</dd></div>
      <div class="stat"><dt>Sem espaços</dt><dd>{{ formatar(valores().semEspacos) }}</dd></div>
      <div class="stat"><dt>Palavras</dt><dd>{{ formatar(valores().palavras) }}</dd></div>
      <div class="stat"><dt>Linhas</dt><dd>{{ formatar(valores().linhas) }}</dd></div>
    </dl>
  `,
})
export class Estatisticas {
  readonly valores = input.required<Contagem>();

  protected readonly formatar = new Intl.NumberFormat('pt-BR').format;
}
