import { IPrestation } from 'app/entities/forfait/prestation.model';
import { IPrestataire } from './prestataire.model';

export interface IPalmaresPrestataire {
  nbrFacture?: number;
  idPrestataire?: number;
  montantTotalFacture?: number;
  nbrPrestation?: number;
  prestataire?: IPrestataire;
  prestationId?: number;
  montantPrestation?: number;
  prestation?: IPrestation;
}

export class PalmaresPrestaire implements IPalmaresPrestataire {
  constructor(
    public nbrFacture?: number,
    public idPrestataire?: number,
    public montantTotalFacture?: number,
    public nbrPrestation?: number,
    public prestataire?: IPrestataire,
    public prestationId?: number,
    public montantPrestation?: number,
    public prestation?: IPrestation
  ) {}
}
