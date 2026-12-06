import { ApplicationConfig } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Rotas com # (ex.: /#/duvidas) funcionam no GitHub Pages sem configuração extra.
    provideRouter(routes, withHashLocation()),
  ],
};
