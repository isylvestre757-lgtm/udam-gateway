import { Moment } from 'moment';

export const enum EtatExercice {
  OUVERT = 'OUVERT',
  FERME = 'FERME',
}

export interface IExercice {
  id?: number;
  annee?: string;
  dateDebut?: Moment;
  dateFin?: Moment;
  etat?: EtatExercice;
  structureId?: number;
}

export class Exercice implements IExercice {
  constructor(
    public id?: number,
    public annee?: string,
    public dateDebut?: Moment,
    public dateFin?: Moment,
    public etat?: EtatExercice,
    public structureId?: number
  ) {}
}
