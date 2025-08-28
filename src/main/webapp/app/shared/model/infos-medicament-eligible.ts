import dayjs from 'dayjs';
import { IMedicament } from './medicament.model';

export interface IInfosMedicamentEligible {
  id?: number;
  eligible?: boolean;
  gestionnaireId?: number;
  typeAssureurId?: number;
  medicamentId?: number;
  medicament?: IMedicament;
}

export class InfosMedicamentEligible implements IInfosMedicamentEligible {
  constructor(
    public id?: number,
    public eligible?: boolean,
    public gestionnaireId?: number,
    public typeAssureurId?: number,
    public medicamentId?: number,
    public medicament?: IMedicament
  ) {}
}
