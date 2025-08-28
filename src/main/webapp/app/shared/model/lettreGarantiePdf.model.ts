import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { ILettreGarantie } from 'app/entities/lettre-garantie/lettre-garantie.model';
import { IPersonneMorale } from 'app/entities/personne-morale/personne-morale.model';
import { IInfosPrestataire } from './infos-prestataire';
import { IInfosSpecialite } from './infos-specialite';

export interface ILettreGarantiePDF {
  lettregarantie?: ILettreGarantie;
  userCreation?: string;
  entreprise?: IPersonneMorale;
  participant?: IAdhesion;
  beneficiaire?: IAdhesion;
  prestataire?: IInfosPrestataire;
  libSpecialite?: string;
  idSpecialite?: string;
  nomStructure?: string;
  adresseStructure?: string;
  telStructure?: string;
  mailStructure?: string;
}
export class LettreGarantiePDF implements ILettreGarantiePDF {
  constructor(
    public lettregarantie?: ILettreGarantie,
    public userCreation?: string,
    public entreprise?: IPersonneMorale,
    public participant?: IAdhesion,
    public beneficiaire?: IAdhesion,
    public prestataire?: IInfosPrestataire,
    public libSpecialite?: string,
    public idSpecialite?: string,
    public nomStructure?: string,
    public adresseStructure?: string,
    public telStructure?: string,
    public mailStructure?: string
  ) {}
}
