import { Injectable, computed, signal } from '@angular/core';
import { estatisticas } from './string-utils';

const LIMITE_HISTORICO = 50;

// Estado do texto. Por ser um serviço, o texto continua lá ao trocar de página.
@Injectable({ providedIn: 'root' })
export class TextoService {
  readonly texto = signal('');
  private readonly historico = signal<string[]>([]);

  readonly podeDesfazer = computed(() => this.historico().length > 0);
  readonly estatisticas = computed(() => estatisticas(this.texto()));

  digitar(valor: string): void {
    this.texto.set(valor);
    this.historico.set([]);
  }

  alterar(novoTexto: string): void {
    this.historico.update((h) => [...h, this.texto()].slice(-LIMITE_HISTORICO));
    this.texto.set(novoTexto);
  }

  desfazer(): boolean {
    const h = this.historico();
    if (h.length === 0) return false;
    this.texto.set(h[h.length - 1]);
    this.historico.set(h.slice(0, -1));
    return true;
  }

  async copiar(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(this.texto());
      return true;
    } catch {
      return false;
    }
  }

  baixar(): void {
    const url = URL.createObjectURL(new Blob([this.texto()], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'texto.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
