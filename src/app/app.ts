import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" routerLink="/">
          <span class="brand-logo" aria-hidden="true">Aa</span>
          <span class="brand-name">Manipulador de Strings</span>
        </a>
        <nav aria-label="Navegação principal">
          <ul class="nav-list">
            <li><a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Ferramenta</a></li>
            <li><a routerLink="/como-usar" routerLinkActive="ativo">Como usar</a></li>
            <li><a routerLink="/duvidas" routerLinkActive="ativo">Dúvidas</a></li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="container layout">
      <div><router-outlet /></div>

      <aside class="ad-slot" aria-label="Publicidade">
        <span class="ad-label">Publicidade</span>
        <div class="ad-box">
          <span class="ad-placeholder">Espaço para anúncio<br />300 × 250</span>
        </div>
      </aside>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© {{ ano }} Manipulador de Strings · Seu texto nunca sai do seu navegador.</p>
        <p>
          Desenvolvido por
          <a href="https://thiagomazzaroli.github.io/Site_Pessoal_Web1/" target="_blank" rel="noopener author">Thiago Mazzaroli</a>
        </p>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly ano = new Date().getFullYear();
}
