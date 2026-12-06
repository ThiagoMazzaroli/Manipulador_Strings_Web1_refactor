# Manipulador de Strings — versão Angular

Refatoração em Angular do [Manipulador de Strings](https://thiagomazzaroli.github.io/Manipulador_Strings_Web1/), que foi feito antes com HTML, CSS e JavaScript puro. As funcionalidades são as mesmas: maiúsculas/minúsculas, trim, remoção de espaços, contador de caracteres, palavras e linhas, copiar, desfazer, baixar `.txt` e limpar.

**Acesse:** https://thiagomazzaroli.github.io/Manipulador_Strings_Web1_refactor/

## Como rodar

```bash
npm install
npm start       # http://localhost:4200
npm run build   # gera a versão publicada em docs/
```

## Estrutura

```
src/app/
  app.ts                  cabeçalho, menu, <router-outlet>, anúncio e rodapé
  app.routes.ts           rotas: ferramenta, como-usar, duvidas
  string-utils.ts         funções de transformação e contagem
  texto.service.ts        estado do texto (signals), copiar e baixar
  conteudo.service.ts     busca o conteúdo das páginas em JSON (fetch)
  componentes/            estatisticas, transformacoes, aviso (toast)
  paginas/                ferramenta, como-usar, duvidas
public/dados/             funcoes.json e perguntas.json
```

## Requisitos do desafio

| Incremento | Como foi feito |
|---|---|
| 1. Migração | App recriado em Angular 21 com componentes standalone. A lógica de `string-utils.js` foi portada para TypeScript. |
| 2. Componentização | Componentes reutilizáveis com `input()`/`output()`: `Estatisticas`, `Transformacoes` e `Aviso`, usados pela página `Ferramenta`. |
| 3. Estado | `getElementById`/`.value`/`.textContent` foram trocados por **signals** no `TextoService`. As estatísticas são um `computed()`. |
| 4. Efeitos e ciclo de vida | `effect()` controla o tempo do toast; `ngOnInit` carrega o conteúdo das páginas; `afterNextRender` reseleciona o trecho transformado. |
| 5. Serviços e APIs | `TextoService` (Clipboard API e download) e `ConteudoService` (`fetch` + `async/await` dos JSON). |
| 6. Navegação | Angular Router: as âncoras `#como-usar` e `#duvidas` viraram páginas. |
| 7. Publicação | `npm run build` gera o site em `docs/`, publicado pelo GitHub Pages (Settings → Pages → Deploy from a branch → `main` / `docs`). |

## Comparação com a versão em JS puro

- **Antes:** 4 arquivos. O JavaScript buscava elementos no DOM e atualizava tudo à mão: contagem, botão "Desfazer", toast.
- **Agora:** a tela é atualizada a partir do estado (signals). Cada parte da interface virou um componente, e o acesso a APIs fica em serviços. Como o texto fica no serviço, ele não se perde ao trocar de página.
- **Custo:** o primeiro acesso baixa cerca de 69 KB (gzip) contra cerca de 9 KB da versão original, por causa do framework. Também passou a existir uma etapa de build.
