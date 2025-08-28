import { Moment } from 'moment';

export const enum TypePiece {
  CIN = 'CIN',
  PASSEPORT = 'PASSEPORT',
}

export interface IPersonnePhysique {
  id?: number | null;
  prenom?: string | null;
  nom?: string | null;
  dateNaissance?: Moment | null;
  lieuNaissance?: string | null;
  adresse?: string | null;
  telephone?: string | null;
  piece?: string | null;
  typePiece?: TypePiece | null;
  immatriculation?: string | null;
  email?: string | null;
  genre?: string | null;
}

export class PersonnePhysique implements IPersonnePhysique {
  constructor(
    public id?: number,
    public prenom?: string,
    public nom?: string,
    public dateNaissance?: Moment,
    public lieuNaissance?: string,
    public adresse?: string,
    public telephone?: string,
    public piece?: string,
    public typePiece?: TypePiece,
    public immatriculation?: string,
    public email?: string,
    public genre?: string
  ) {}
}
