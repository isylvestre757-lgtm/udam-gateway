import { IAdhesion } from './adhesion.model';
import { ICotisation } from './cotisation.model';
import { IConvention } from './convention.model';

export interface IAdhesionWithCotisationAndConvention {
  adhesion?: IAdhesion;
  cotisation?: ICotisation;
  convention?: IConvention;
}

export class AdhesionWithCotisationAndConvention implements IAdhesionWithCotisationAndConvention {
  constructor(public adhesion?: IAdhesion, public cotisation?: ICotisation, public convention?: IConvention) {}
}
