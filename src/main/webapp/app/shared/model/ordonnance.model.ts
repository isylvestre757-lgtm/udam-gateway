import { Moment } from 'moment';

export const enum NatureOrdonnance {
  MEDICAMENT = 'MEDICAMENT',
  PRESTATION = 'PRESTATION',
}

export interface IOrdonnance {
  id?: number;
  personnePhysiqueId?: number;
  numero?: number;
  etat?: string;
  dateDelivrance?: Moment;
  natureOrdonnance?: NatureOrdonnance;
}

export class Ordonnance implements IOrdonnance {
  constructor(
    public id?: number,
    public personnePhysiqueId?: number,
    public numero?: number,
    public etat?: string,
    public dateDelivrance?: Moment,
    public natureOrdonnance?: NatureOrdonnance
  ) {}
}
