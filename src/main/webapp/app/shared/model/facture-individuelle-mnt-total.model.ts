import { IMontantsTotauxFactureIndiv } from './montants-totaux-facture-indiv.model';
import { InfosFactureIndividuelWithAssureAndDetails } from './infos-facture-indiv-with-assure-and-details.model';

export interface IFactureIndivMontantTotal {
  factures?: InfosFactureIndividuelWithAssureAndDetails[];
  montantTotal?: IMontantsTotauxFactureIndiv;
}

export class FactureIndivMontantTotal implements IFactureIndivMontantTotal {
  constructor(public factures?: InfosFactureIndividuelWithAssureAndDetails[], public montantTotal?: IMontantsTotauxFactureIndiv) {}
}
