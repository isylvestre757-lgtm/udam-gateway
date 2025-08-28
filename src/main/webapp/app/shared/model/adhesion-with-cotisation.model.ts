import { IAdhesion } from './adhesion.model';
import { Moment } from 'moment';
import { ICotisation } from './cotisation.model';

export interface IAdhesionWithCotisation {
  adhesion?: IAdhesion;
  cotisation?: ICotisation;
  cotisations?: ICotisation[];
}

export class AdhesionWithCotisation implements IAdhesionWithCotisation {
  constructor(public adhesion?: IAdhesion, public cotisation?: ICotisation, public cotisations?: ICotisation[]) {}
}
