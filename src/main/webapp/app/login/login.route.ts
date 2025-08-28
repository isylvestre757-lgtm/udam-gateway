import { Route } from '@angular/router';
import { LoginComponent } from './login.component';

export const LOGIN_ROUTE: Route = {
  path: '',
  component: LoginComponent,
  data: {
    pageTitle: "GESTAM-Système de Gestion de l'Assurance Maladie",
  },
};
