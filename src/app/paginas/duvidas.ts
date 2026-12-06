import { Component, OnInit, inject, signal } from '@angular/core';
import { ConteudoService, Pergunta } from '../conteudo.service';

@Component({
  selector: 'app-duvidas',
  template: `
    <section class="card">
      <h1>Perguntas frequentes</h1>

      @if (carregando()) {
        <p>Carregando…</p>
      } @else if (erro()) {
        <p>Não foi possível carregar as perguntas.</p>
      } @else {
        @for (p of perguntas(); track p.pergunta) {
          <details>
            <summary>{{ p.pergunta }}</summary>
            <p>{{ p.resposta }}</p>
          </details>
        }
      }
    </section>
  `,
})
export class Duvidas implements OnInit {
  private readonly conteudo = inject(ConteudoService);

  protected readonly perguntas = signal<Pergunta[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal(false);

  async ngOnInit(): Promise<void> {
    try {
      this.perguntas.set(await this.conteudo.perguntas());
    } catch {
      this.erro.set(true);
    } finally {
      this.carregando.set(false);
    }
  }
}
