import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { IMedicament } from './medicament.model';

export interface IDetailOrdonnanceMedic {
  id?: number;
  medicamentId?: number;
  medicament?: IMedicament;
  montant?: number;
  quantitePrescrite?: number;
  quantiteRestante?: number;
  quantiteFournie?: number;
  ordonnance?: IOrdonnance;

  tauxCouverture?: number;
  tiersPayant?: number;
  ticketModerateur?: number;
  posologie?: string;
}

export class DetailOrdonnanceMedic implements IDetailOrdonnanceMedic {
  constructor(
    public id?: number,
    public medicamentId?: number,
    public medicament?: IMedicament,
    public montant?: number,
    public quantitePrescrite?: number,
    public quantiteRestante?: number,
    public quantiteFournie?: number,
    public ordonnance?: IOrdonnance,
    public tauxCouverture?: number,
    public tiersPayant?: number,
    public ticketModerateur?: number,
    public posologie?: string
  ) {}
}
