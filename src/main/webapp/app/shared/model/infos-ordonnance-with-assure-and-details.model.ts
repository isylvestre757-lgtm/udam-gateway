import { IOrdonnance } from './ordonnance.model';
import { IDetailOrdonnanceMedic } from './detail-ordonnance-medic.model';
import { IDetailOrdonnancePresta } from './detail-ordonnance-presta.model';
import { IInfosAssureRechercheOrdonnance } from './infos-assure-recherche-ordonnance';
import { IPrestataire } from './prestataire';

export interface IInfosOrdonnanceWithAssureAndDetails {
  ordonnance?: IOrdonnance;
  infosAssure?: IInfosAssureRechercheOrdonnance;
  medicaments?: IDetailOrdonnanceMedic[];
  prestations?: IDetailOrdonnancePresta[];
  prestataire?: IPrestataire;
}

export class InfosOrdonnanceWithAssureAndDetails implements IInfosOrdonnanceWithAssureAndDetails {
  constructor(
    public ordonnance?: IOrdonnance,
    public infosAssure?: IInfosAssureRechercheOrdonnance,
    public medicaments?: IDetailOrdonnanceMedic[],
    public prestations?: IDetailOrdonnancePresta[],
    public prestataire?: IPrestataire
  ) {}
}
