import { ITableValeur } from 'app/shared/model/table-valeur.model';
//import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { ILocalite } from 'app/shared/model/localite.model';

export interface IPyramideSanitaire {
  id?: number;
  code?: string;
  libelle?: string;
  contactNom?: string;
  contactTelephone?: string;
  contactEmail?: string;
  adresseStructure?: string;
  telephoneStructure?: string;
  emailStructure?: string;
  niveau?: ITableValeur;
  //pyramideSanitaire?: IPyramideSanitaire;
  region?: ILocalite;
  departement?: ILocalite;
}

export class PyramideSanitaire implements IPyramideSanitaire {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public contactNom?: string,
    public contactTelephone?: string,
    public contactEmail?: string,
    public adresseStructure?: string,
    public telephoneStructure?: string,
    public emailStructure?: string,
    public niveau?: ITableValeur,
    // public pyramideSanitaire?: IPyramideSanitaire,
    public region?: ILocalite,
    public departement?: ILocalite
  ) {}
}
