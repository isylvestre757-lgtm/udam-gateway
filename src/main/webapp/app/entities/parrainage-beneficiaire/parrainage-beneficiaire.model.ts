import { IParrainage } from '../parrainage/parrainage.model';
import { IBeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';

export interface IParrainageBeneficiaire {
  id?: number;
  parrainage?: IParrainage;
  beneficiaireSunu?: IBeneficiaireSunu;
}

export class ParrainageBeneficiaire implements IParrainageBeneficiaire {
  constructor(public id?: number, public parrainage?: IParrainage, public beneficiaireSunu?: IBeneficiaireSunu) {}
}
