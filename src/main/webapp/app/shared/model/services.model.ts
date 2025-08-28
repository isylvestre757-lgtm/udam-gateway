import { Moment } from 'moment';

export const enum EtatServices {
  ACTIF = 'ACTIF',
  DESACTIF = 'DESACTIF',
}

export interface IServices {
  id?: number;
  code?: string;
  libelle?: string;
  etat?: EtatServices;
  date_creation?: Moment;
  id_user_insert?: number;
  date_last_update?: Moment;
  id_last_user_update?: number;
  structure_id?: number;
}

export class Services implements IServices {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public etat?: EtatServices,
    public date_creation?: Moment,
    public id_user_insert?: number,
    public date_last_update?: Moment,
    public id_last_user_update?: number,
    public structure_id?: number
  ) {}
}
