import { Moment } from 'moment';

export const enum Sexe {
  MASCULIN = 'MASCULIN',
  FEMININ = 'FEMININ',
}

export const enum TypePiece {
  CNI = 'CNI',
  PASSPORT = 'PASSPORT',
  PERMIS = 'PERMIS',
  CARTE_CONSULAIRE = 'CARTE_CONSULAIRE',
}

export const enum EtatPrestataireSoins {
  ACTIF = 'ACTIF',
  DESACTIF = 'DESACTIF',
}

export interface IPrestataireSoins {
  id?: number;
  nom?: string;
  prenom?: string;
  sexe?: Sexe;
  adresse?: string;
  telephone?: string;
  dateNaissance?: Moment;
  email?: string;
  typePiece?: TypePiece;
  piece?: string;
  etat?: EtatPrestataireSoins;
  dateCreation?: Moment;
  idUserInsert?: number;
  dateLastUpdate?: Moment;
  idLastUserUpdate?: number;
  specialiteId?: number;
  specialite?: string;
  structureId?: number;
}

export class PrestataireSoins implements IPrestataireSoins {
  constructor(
    public id?: number,
    public nom?: string,
    public prenom?: string,
    public sexe?: Sexe,
    public adresse?: string,
    public telephone?: string,
    public dateNaissance?: Moment,
    public email?: string,
    public typePiece?: TypePiece,
    public piece?: string,
    public etat?: EtatPrestataireSoins,
    public dateCreation?: Moment,
    public idUserInsert?: number,
    public dateLastUpdate?: Moment,
    public idLastUserUpdate?: number,
    public specialiteId?: number,
    public specialite?: string,
    public structureId?: number
  ) {}
}
