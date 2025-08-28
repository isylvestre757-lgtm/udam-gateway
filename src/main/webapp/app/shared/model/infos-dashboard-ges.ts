import { IInfosFactureIndividuelle } from './infos-facture-individuelle.model';

export interface IInfosDashboardGes {
  nbMutuelle?: number;
  nbBenef?: number;
  nbAdhesion?: number;
}

export class InfosDashboardGes implements IInfosDashboardGes {
  constructor(public nbMutuelle?: number, public nbBenef?: number, public nbAdhesion?: number) {}
}
