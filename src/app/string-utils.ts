const LOCALE = 'pt-BR';

const CONECTIVOS = new Set([
  'a', 'o', 'as', 'os', 'e', 'de', 'da', 'do', 'das', 'dos',
  'em', 'na', 'no', 'nas', 'nos', 'com', 'para', 'por',
]);

const ESPACO_HORIZONTAL = /[^\S\n]+/g;
const PALAVRA = /\p{L}[\p{L}\p{M}'’]*/gu;
const INICIO_DE_FRASE = /(^\s*|[.!?…]\s+|\n\s*)([«"“'‘(¿¡]*)(\p{L})/gu;

export function maiusculas(texto: string): string {
  return texto.toLocaleUpperCase(LOCALE);
}

export function minusculas(texto: string): string {
  return texto.toLocaleLowerCase(LOCALE);
}

function capitalizar(palavra: string): string {
  return palavra.charAt(0).toLocaleUpperCase(LOCALE) + palavra.slice(1);
}

export function titulo(texto: string): string {
  const base = minusculas(texto);
  let fimAnterior = 0;
  let inicioDeFrase = true;

  return base.replace(PALAVRA, (palavra: string, posicao: number) => {
    const entre = base.slice(fimAnterior, posicao);
    if (/[\n.!?:]/.test(entre)) inicioDeFrase = true;
    fimAnterior = posicao + palavra.length;

    const manterMinuscula = !inicioDeFrase && CONECTIVOS.has(palavra);
    inicioDeFrase = false;
    return manterMinuscula ? palavra : capitalizar(palavra);
  });
}

export function frase(texto: string): string {
  return minusculas(texto).replace(
    INICIO_DE_FRASE,
    (_: string, antes: string, abertura: string, letra: string) =>
      antes + abertura + letra.toLocaleUpperCase(LOCALE),
  );
}

export function trim(texto: string): string {
  return texto
    .split('\n')
    .map((linha) => linha.trim())
    .join('\n')
    .trim();
}

export function removerEspacosExtras(texto: string): string {
  return trim(texto.replace(ESPACO_HORIZONTAL, ' ')).replace(/\n{3,}/g, '\n\n');
}

export function removerTodosEspacos(texto: string): string {
  return texto.replace(ESPACO_HORIZONTAL, '');
}

export function removerQuebrasDeLinha(texto: string): string {
  return texto
    .split('\n')
    .map((linha) => linha.trim())
    .filter((linha) => linha !== '')
    .join(' ');
}

const segmentador = new Intl.Segmenter(LOCALE, { granularity: 'grapheme' });
const PRECISA_SEGMENTAR = /[\p{M}‍\r\u{10000}-\u{10FFFF}]/u;

// Emojis e acentos combinados contam como 1 caractere.
export function contarCaracteres(texto: string): number {
  if (!PRECISA_SEGMENTAR.test(texto)) return texto.length;
  return [...segmentador.segment(texto)].length;
}

export function contarPalavras(texto: string): number {
  const blocos = texto.match(/\S+/g) ?? [];
  return blocos.filter((bloco) => /[\p{L}\p{N}]/u.test(bloco)).length;
}

export function contarLinhas(texto: string): number {
  return texto === '' ? 0 : texto.split('\n').length;
}

export interface Contagem {
  caracteres: number;
  semEspacos: number;
  palavras: number;
  linhas: number;
}

export function estatisticas(texto: string): Contagem {
  return {
    caracteres: contarCaracteres(texto),
    semEspacos: contarCaracteres(texto.replace(/\s+/g, '')),
    palavras: contarPalavras(texto),
    linhas: contarLinhas(texto),
  };
}

export interface Transformacao {
  rotulo: string;
  fn: (texto: string) => string;
}

export const TRANSFORMACOES: Transformacao[] = [
  { rotulo: 'MAIÚSCULAS', fn: maiusculas },
  { rotulo: 'minúsculas', fn: minusculas },
  { rotulo: 'Primeira Letra Maiúscula', fn: titulo },
  { rotulo: 'Tipo frase', fn: frase },
  { rotulo: 'Trim', fn: trim },
  { rotulo: 'Remover espaços extras', fn: removerEspacosExtras },
  { rotulo: 'Remover todos os espaços', fn: removerTodosEspacos },
  { rotulo: 'Remover quebras de linha', fn: removerQuebrasDeLinha },
];
