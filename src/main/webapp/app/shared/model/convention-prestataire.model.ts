import { IConvention } from './convention.model';
import { IStructure } from './structure.model';

export interface IConventionPrestataire {
  convention?: IConvention;
  prestataire?: IStructure;
}

export class ConventionPrestataire implements IConventionPrestataire {
  constructor(public convention?: IConvention, public prestataire?: IStructure) {}
}
