import { Routes } from '@angular/router';
import { ComoUsar } from './paginas/como-usar';
import { Duvidas } from './paginas/duvidas';
import { Ferramenta } from './paginas/ferramenta';

export const routes: Routes = [
  {
    path: '',
    component: Ferramenta,
    title: 'Manipulador de Strings Online: Maiúsculas, Minúsculas, Trim e Contador de Caracteres',
  },
  { path: 'como-usar', component: ComoUsar, title: 'Como usar | Manipulador de Strings' },
  { path: 'duvidas', component: Duvidas, title: 'Perguntas frequentes | Manipulador de Strings' },
  { path: '**', redirectTo: '' },
];
