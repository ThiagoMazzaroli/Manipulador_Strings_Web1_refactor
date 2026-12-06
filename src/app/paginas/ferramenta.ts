import { Component, ElementRef, Injector, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { Aviso } from '../componentes/aviso';
import { Estatisticas } from '../componentes/estatisticas';
import { Transformacoes } from '../componentes/transformacoes';
import { TRANSFORMACOES, Transformacao } from '../string-utils';
import { TextoService } from '../texto.service';

@Component({
  selector: 'app-ferramenta',
  imports: [Estatisticas, Transformacoes, Aviso],
  template: `
    <section class="card" aria-labelledby="titulo-ferramenta">
      <h1 id="titulo-ferramenta">Manipulador de strings online</h1>
      <p class="lead">Cole o texto, clique na transformação e copie o resultado. Tudo acontece no seu navegador.</p>

      <label class="field-label" for="texto">Seu texto</label>
      <textarea
        #campo
        id="texto"
        class="text-input"
        rows="9"
        placeholder="Digite ou cole seu texto aqui..."
        spellcheck="false"
        autocomplete="off"
        [value]="texto.texto()"
        (input)="texto.digitar(campo.value)"
      ></textarea>

      <app-estatisticas [valores]="texto.estatisticas()" />

      <app-transformacoes [lista]="transformacoes" (escolher)="aplicar($event)" />

      <div class="toolbar">
        <button type="button" class="btn btn-primary" (click)="copiar()">Copiar texto</button>
        <button type="button" class="btn" [disabled]="!texto.podeDesfazer()" (click)="desfazer()">Desfazer</button>
        <button type="button" class="btn" (click)="baixar()">Baixar .txt</button>
        <button type="button" class="btn btn-danger" (click)="limpar()">Limpar</button>
      </div>
    </section>

    <app-aviso [mensagem]="aviso()" />
  `,
})
export class Ferramenta {
  protected readonly texto = inject(TextoService);
  protected readonly transformacoes = TRANSFORMACOES;
  protected readonly aviso = signal<{ texto: string } | null>(null);

  private readonly campo = viewChild.required<ElementRef<HTMLTextAreaElement>>('campo');
  private readonly injector = inject(Injector);

  private avisar(texto: string): void {
    this.aviso.set({ texto });
  }

  protected aplicar(t: Transformacao): void {
    const campo = this.campo().nativeElement;
    const texto = this.texto.texto();
    if (texto === '') {
      this.avisar('Digite ou cole um texto primeiro.');
      campo.focus();
      return;
    }

    const { selectionStart: inicio, selectionEnd: fim } = campo;
    const soSelecao = fim > inicio && fim - inicio < texto.length;
    const alvo = soSelecao ? texto.slice(inicio, fim) : texto;
    const resultado = t.fn(alvo);

    if (resultado === alvo) {
      this.avisar(`${t.rotulo}: nada para alterar.`);
      return;
    }

    if (soSelecao) {
      this.texto.alterar(texto.slice(0, inicio) + resultado + texto.slice(fim));
      // Depois que o Angular atualizar o textarea, seleciona o trecho transformado.
      afterNextRender(() => campo.setSelectionRange(inicio, inicio + resultado.length), {
        injector: this.injector,
      });
      this.avisar(`${t.rotulo} aplicado ao trecho selecionado.`);
    } else {
      this.texto.alterar(resultado);
      this.avisar(`${t.rotulo} aplicado.`);
    }
  }

  protected async copiar(): Promise<void> {
    if (this.texto.texto() === '') {
      this.avisar('Não há texto para copiar.');
      return;
    }
    const copiou = await this.texto.copiar();
    this.avisar(copiou ? 'Texto copiado! É só colar onde quiser.' : 'Não deu para copiar automaticamente. Use Ctrl+C.');
  }

  protected baixar(): void {
    if (this.texto.texto() === '') {
      this.avisar('Não há texto para baixar.');
      return;
    }
    this.texto.baixar();
    this.avisar('Download iniciado.');
  }

  protected desfazer(): void {
    if (this.texto.desfazer()) this.avisar('Alteração desfeita.');
  }

  protected limpar(): void {
    if (this.texto.texto() !== '') {
      this.texto.alterar('');
      this.avisar('Texto apagado. Use Desfazer para recuperar.');
    }
    this.campo().nativeElement.focus();
  }
}
