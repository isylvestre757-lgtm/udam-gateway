import * as dayjs from 'dayjs';

export const enum EtatExercice {
  OUVERT = 'OUVERT',
  FERME = 'FERME',
}

export interface IExercice {
  id?: number;
  annee?: string;
  dateDebut?: dayjs.Dayjs | null;
  dateFin?: dayjs.Dayjs | null;
  etat?: EtatExercice;
  structureId?: number;
}

export class Exercice implements IExercice {
  constructor(
    public id?: number,
    public annee?: string,
    public dateDebut?: dayjs.Dayjs | null,
    public dateFin?: dayjs.Dayjs | null,
    public etat?: EtatExercice,
    public structureId?: number
  ) {}
}
