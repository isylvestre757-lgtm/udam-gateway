import { ICompte } from 'app/entities/compte/model/compte.model';
import { IEtablissementBancaire } from 'app/entities/etablissement-bancaire/model/etablissement-bancaire.model';

export interface ICompteBancaire {
  id?: number;
  codeAgence?: string;
  numeroCompte?: string;
  cleRib?: string;
  intituleCompte?: string;
  adresseAgence?: string;
  sousCompte?: string;
  structureId?: number;
  etablissementBancaire?: IEtablissementBancaire;
  compte?: ICompte;
}

export class CompteBancaire implements ICompteBancaire {
  constructor(
    public id?: number,
    public codeAgence?: string,
    public numeroCompte?: string,
    public cleRib?: string,
    public intituleCompte?: string,
    public adresseAgence?: string,
    public sousCompte?: string,
    public structureId?: number,
    public etablissementBancaire?: IEtablissementBancaire,
    public compte?: ICompte
  ) {}
}
