import { IFactureIndividuel } from './facture-individuel.model';
import { IInfosAssureRechercheFactureIndiv } from './infos-assure-recherche-facture-indiv';

export interface IInfosFactureIndividuelWithAssureAndDetails {
  facture?: IFactureIndividuel;
  infosAssure?: IInfosAssureRechercheFactureIndiv;
  assureur?: string;
}

export class InfosFactureIndividuelWithAssureAndDetails implements IInfosFactureIndividuelWithAssureAndDetails {
  constructor(public facture?: IFactureIndividuel, public infosAssure?: IInfosAssureRechercheFactureIndiv, public assureur?: string) {}
}
