import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { IBonCommande } from 'app/entities/bon-commande/bon-commande.model';
import { IPersonneMorale } from 'app/entities/personne-morale/personne-morale.model';
import { IInfosPrestataire } from './infos-prestataire';

export interface IBonCommandePDF {
  bonCommande?: IBonCommande;
  userCreation?: string;
  entreprise?: IPersonneMorale;
  participant?: IAdhesion;
  beneficiaire?: IAdhesion;
  prestataire?: IInfosPrestataire;
  nomStructure?: string;
  adresseStructure?: string;
  telStructure?: string;
  mailStructure?: string;
}
export class BonCommandePDF implements IBonCommandePDF {
  constructor(
    public bonCommande?: IBonCommande,
    public userCreation?: string,
    public entreprise?: IPersonneMorale,
    public participant?: IAdhesion,
    public beneficiaire?: IAdhesion,
    public prestataire?: IInfosPrestataire,
    public nomStructure?: string,
    public adresseStructure?: string,
    public telStructure?: string,
    public mailStructure?: string
  ) {}
}
