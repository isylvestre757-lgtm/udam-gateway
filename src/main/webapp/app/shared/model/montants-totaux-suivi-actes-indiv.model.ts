import { ISuiviActesFactureIndivDto } from './suivi-actes-facture-indiv.model';
import { IMontantsTotauxFactureIndiv } from './montants-totaux-facture-indiv.model';

export interface IMontantTotalSuiviActesFactureIndiv {
  suiviActes?: ISuiviActesFactureIndivDto[];
  mntTotal?: IMontantsTotauxFactureIndiv;
}

export class MontantTotalSuiviActesFactureIndiv implements IMontantTotalSuiviActesFactureIndiv {
  constructor(public suiviActes?: ISuiviActesFactureIndivDto[], public mntTotal?: IMontantsTotauxFactureIndiv) {}
}
