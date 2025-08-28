import { ICompte } from '../compte/model/compte.model';

export interface ICompteRegime {
  id?: number;
  gestionnaireId?: number;
  typeStructureId?: number;
  compte?: ICompte;
  isChecked?: boolean;
}

export class CompteRegime implements ICompteRegime {
  constructor(
    public id?: number,
    public gestionnaireId?: number,
    public typeStructureId?: number,
    public compte?: ICompte,
    public isChecked?: boolean
  ) {}
}
