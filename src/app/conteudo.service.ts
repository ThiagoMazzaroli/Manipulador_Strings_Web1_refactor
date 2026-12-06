import { Injectable } from '@angular/core';

export interface Funcao {
  funcao: string;
  descricao: string;
  exemplo: { antes: string; depois: string };
}

export interface Pergunta {
  pergunta: string;
  resposta: string;
}

// Busca o conteúdo das páginas "Como usar" e "Dúvidas" em arquivos JSON.
@Injectable({ providedIn: 'root' })
export class ConteudoService {
  funcoes(): Promise<Funcao[]> {
    return this.buscar('dados/funcoes.json');
  }

  perguntas(): Promise<Pergunta[]> {
    return this.buscar('dados/perguntas.json');
  }

  private async buscar<T>(url: string): Promise<T> {
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao buscar ${url}`);
    return resposta.json();
  }
}
