import * as dayjs from 'dayjs';

export const enum EtatSpecialite {
  ACTIF = 'ACTIF',
  DESACTIF = 'DESACTIF',
  SUPPRIME = 'SUPPRIME',
}

export interface ISpecialite {
  id?: number;
  code?: string;
  libelle?: string;
  etat?: EtatSpecialite;
  dateCreation?: dayjs.Dayjs | null;
  idUserInsert?: number;
  dateLastUpdate?: dayjs.Dayjs | null;
  idLastUserUpdate?: number;
  dateDelete?: dayjs.Dayjs | null;
  idLastUserDelete?: number;
  isChecked?: boolean | null;
}

export class Specialite implements ISpecialite {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public etat?: EtatSpecialite,
    public dateCreation?: dayjs.Dayjs | null,
    public idUserInsert?: number,
    public dateLastUpdate?: dayjs.Dayjs | null,
    public idLastUserUpdate?: number,
    public dateDelete?: dayjs.Dayjs | null,
    public idLastUserDelete?: number,
    public isChecked?: boolean | null
  ) {}
}
