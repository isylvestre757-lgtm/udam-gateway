import { ICompte } from 'app/entities/compte/model/compte.model';
import { IExercice } from 'app/entities/exercice/model/exercice.model';
import * as dayjs from 'dayjs';

export const enum TypeRessource {
  ACTIFS = 'ACTIFS',
  PASSIFS = 'PASSIFS',
}

export interface IBilanOuverture {
  id?: number;
  montant?: number;
  typeRessource?: string;
  structureId?: number;
  dateOuverture?: any | null;
  compte?: ICompte;
  exercice?: IExercice;
  isChecked?: boolean;
}

export class BilanOuverture implements IBilanOuverture {
  constructor(
    public id?: number,
    public montant?: number,
    public typeRessource?: string,
    public structureId?: number,
    public dateOuverture?: any,
    public compte?: ICompte,
    public exercice?: IExercice,
    public isChecked?: boolean
  ) {}
}
