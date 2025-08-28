import { IConvention } from './convention.model';
import { IStructure } from './structure.model';

export interface IConventionAssureur {
  convention?: IConvention;
  assureur?: IStructure;
}

export class ConventionAssureur implements IConventionAssureur {
  constructor(public convention?: IConvention, public assureur?: IStructure) {}
}
