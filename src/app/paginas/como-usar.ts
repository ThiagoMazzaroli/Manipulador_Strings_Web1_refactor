import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConteudoService, Funcao } from '../conteudo.service';

@Component({
  selector: 'app-como-usar',
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>Como usar</h1>
      <ol class="steps">
        <li>Cole ou digite o texto na caixa da <a routerLink="/">ferramenta</a>.</li>
        <li>Veja a contagem de caracteres, palavras e linhas mudar na hora.</li>
        <li>Clique na transformação desejada. Dá para aplicar várias em sequência.</li>
        <li>Clique em <strong>Copiar texto</strong> (ou <strong>Baixar .txt</strong>) para levar o resultado.</li>
      </ol>
      <p class="tip">
        <strong>Dica:</strong> selecione só um trecho antes de clicar para transformar apenas aquela parte.
        Se errar, use <strong>Desfazer</strong>.
      </p>

      <h2>O que cada função faz</h2>
      <p class="legend"><code>␣</code> representa um espaço e <code>↵</code> uma quebra de linha.</p>

      @if (carregando()) {
        <p>Carregando…</p>
      } @else if (erro()) {
        <p>Não foi possível carregar a lista de funções.</p>
      } @else {
        <div class="table-wrap">
          <table class="fn-table">
            <thead>
              <tr><th scope="col">Função</th><th scope="col">O que faz</th><th scope="col">Exemplo</th></tr>
            </thead>
            <tbody>
              @for (f of funcoes(); track f.funcao) {
                <tr>
                  <td>{{ f.funcao }}</td>
                  <td>{{ f.descricao }}</td>
                  <td><code>{{ f.exemplo.antes }}</code> → <code>{{ f.exemplo.depois }}</code></td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
})
export class ComoUsar implements OnInit {
  private readonly conteudo = inject(ConteudoService);

  protected readonly funcoes = signal<Funcao[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal(false);

  async ngOnInit(): Promise<void> {
    try {
      this.funcoes.set(await this.conteudo.funcoes());
    } catch {
      this.erro.set(true);
    } finally {
      this.carregando.set(false);
    }
  }
}
