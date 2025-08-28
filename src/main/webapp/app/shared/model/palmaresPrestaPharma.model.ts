import { IPrestataire } from './prestataire.model';
import { IOrdonnance } from './ordonnance.model';
import { IMedicament } from './medicament.model';

export interface IPalmaresPrestaPharma {
  nbrFacture: number;
  idPrestataire: number;
  montantTotalFacture: number;
  nbrOrdonnance: number;
  prestataire: IPrestataire;
  prestationId: number;
  medicamentId: number;
  montantOrdonnance: number;
  ordonnance: IOrdonnance;
  medicament: IMedicament;
}

export class PalmaresPrestaPharma implements IPalmaresPrestaPharma {
  constructor(
    public nbrFacture: number,
    public idPrestataire: number,
    public montantTotalFacture: number,
    public nbrOrdonnance: number,
    public prestataire: IPrestataire,
    public prestationId: number,
    public medicamentId: number,
    public montantOrdonnance: number,
    public ordonnance: IOrdonnance,
    public medicament: IMedicament
  ) {}
}
