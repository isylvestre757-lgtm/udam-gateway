import { Moment } from 'moment';
import { TypeClient } from './type-client.model';

export const enum TypePiece {
  CNI = 'CNI',
  PASSEPORT = 'PASSEPORT',
  CARTE_HOPITAL = 'CARTE_HOPITAL',
  PERMIS = 'PERMIS',
  EXTRAIT_DE_NAISSANCE = 'EXTRAIT_DE_NAISSANCE',
  CARNET_VACCINATION = 'CARNET_VACCINATION',
}

export interface IClient {
  id?: number;
  prenom?: string;
  nom?: string;
  dateNaissance?: Moment;
  lieuNaissance?: string;
  adresse?: string;
  telephone?: string;
  piece?: string;
  typePiece?: TypePiece;
  immatriculation?: string;
  email?: string;
  genre?: string;
  nomMere?: string;
  prenomMere?: string;
  prenomPere?: string;
  cniPere?: string;
  cniMere?: string;
  dateInsert?: Moment;
  lastDateUpdate?: Moment;
  profession?: string;
  typeClient?: TypeClient;
  personnePhysiqueId?: number;
}

export class Client implements IClient {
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
    public genre?: string,
    public nomMere?: string,
    public prenomMere?: string,
    public prenomPere?: string,
    public cniPere?: string,
    public cniMere?: string,
    public dateInsert?: Moment,
    public lastDateUpdate?: Moment,
    public profession?: string,
    public typeClient?: TypeClient,
    public personnePhysiqueId?: number
  ) {}
}
