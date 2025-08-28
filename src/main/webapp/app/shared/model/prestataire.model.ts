import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { ITypeStructure } from './type-structure.model';
import { ICategorie } from './categorie.model';
import { IStructure } from './structure.model';
import { ILocalite } from 'app/shared/model/localite.model';

export interface IPrestataire {
  id?: number;
  code?: string;
  libelle?: string;
  contactEmail?: string;
  sigle?: string;
  adresse?: string;
  telephone?: string;
  fax?: string;
  email?: string;
  sitWeb?: string;
  horaire?: string;
  latitude?: number;
  longitude?: number;
  precision?: number;
  altitude?: number;
  contactNom?: string;
  modePrestataire?: ITableValeur;
  region?: ILocalite;
  departement?: ILocalite;
  commune?: ILocalite;
  typePrestataire?: ITypePrestataire;
  pyramideSanitaire?: IPyramideSanitaire;
  structure?: IStructure;
  typeStructure?: ITypeStructure;
  categorie?: ICategorie;
}

export class Prestataire implements IPrestataire {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public contactEmail?: string,
    public sigle?: string,
    public adresse?: string,
    public telephone?: string,
    public fax?: string,
    public email?: string,
    public sitWeb?: string,
    public horaire?: string,
    public latitude?: number,
    public longitude?: number,
    public precision?: number,
    public altitude?: number,
    public contactNom?: string,
    public modePrestataire?: ITableValeur,
    public region?: ILocalite,
    public departement?: ILocalite,
    public commune?: ILocalite,
    public typePrestataire?: ITypePrestataire,
    public pyramideSanitaire?: IPyramideSanitaire,
    public structure?: IStructure,
    public typeStructure?: ITypeStructure,
    public categorie?: ICategorie //  public prestataireFaitiere?: IPrestataire
  ) {}
}
