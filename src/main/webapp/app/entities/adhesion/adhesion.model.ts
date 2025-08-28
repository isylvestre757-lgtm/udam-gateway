import * as dayjs from 'dayjs';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { ITypeGroupe } from 'app/entities/type-groupe/type-groupe.model';
import { ITypeBeneficiaire } from '../type-beneficiaire/type-beneficiaire.model';
//import { ITypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';

export interface IAdhesion {
  id?: number;
  adhesionType?: string | null;
  denomination?: string | null;
  montantAcompte?: number;
  nbrMembre?: number | null;
  nbrMembreInsert?: number | null;
  nbrAdherent?: number | null;
  prenom?: string | null;
  nom?: string | null;
  sexe?: string | null;
  lieuNaissance?: string | null;
  dateNaissance?: string | null;
  idRegion?: number | null;
  idDepartement?: number | null;
  telephone?: string | null;
  typePiece?: string | null;
  numeroPiece?: string | null;
  email?: string | null;
  codeRegion?: string | null;
  adresse?: string | null;
  dateAdhesion?: any | null;
  ecritureComptable?: boolean | null;
  estPaye?: boolean | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  typeGroupe?: ITypeGroupe | null;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  isChecked?: boolean | null;
  dateDebutc?: string;
  dateFinc?: string;
  numeroRNU?: string | null;
  photo?: string | null;
  photoContentType?: string | null;
  commune?: string | null;
  statut?: string | null;
}

export class Adhesion implements IAdhesion {
  constructor(
    public id?: number,
    public adhesionType?: string | null,
    public denomination?: string | null,
    public montantAcompte?: number,
    public nbrMembre?: number | null,
    public nbrMembreInsert?: number | null,
    public nbrAdherent?: number | null,
    public prenom?: string | null,
    public nom?: string | null,
    public sexe?: string | null,
    public idRegion?: number | null,
    public idDepartement?: number | null,
    public lieuNaissance?: string | null,
    public dateNaissance?: string | null,
    public telephone?: string | null,
    public typePiece?: string | null,
    public numeroPiece?: string | null,
    public email?: string | null,
    public adresse?: string | null,
    public dateAdhesion?: any | null,
    public ecritureComptable?: boolean | null,
    public estPaye?: boolean | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public typeGroupe?: ITypeGroupe | null,
    public typeBeneficiaire?: ITypeBeneficiaire | null,
    public codeRegion?: string | null,
    public isChecked?: boolean | null,
    public dateDebutc?: string,
    public dateFinc?: string,
    public numeroRNU?: string | null,
    public photo?: string | null,
    public photoContentType?: string | null,
    public commune?: string | null,
    public statut?: string | null
  ) {
    this.estPaye = this.estPaye ?? false;
    this.isChecked = this.isChecked ?? false;
  }
}

export function getAdhesionIdentifier(adhesion: IAdhesion): number | undefined {
  return adhesion.id;
}
