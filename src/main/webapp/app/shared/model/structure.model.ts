import { TypeLocalite } from 'app/entities/type-localite/model/type-localite.model';
import { ITypeStructure } from './type-structure.model';
import { UserDTO } from './userDTO.model';
import { ILocalite } from 'app/shared/model/localite.model';

export interface IStructure {
  id?: number;
  code?: string;
  libelle?: string;
  adresse?: string;
  telephone?: string;
  email?: string;
  champIntervention?: TypeLocalite;
  region?: ILocalite | null;
  departement?: ILocalite;
  commune?: ILocalite;
  type?: ITypeStructure;
  typeStructureGererCode?: string;
  userInfos?: UserDTO;
  horaire?: string;
  siteWeb?: string;
  sigle?: string;
  fax?: string;
  longitude?: number;
  latitude?: number;
  contactNom?: string;
  contactTelephone?: string;
  contactEmail?: string;
  photo?: string | null;
  photoContentType?: string | null;
  signature?: string | null;
  signatureContentType?: string | null;
}

export class Structure implements IStructure {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public adresse?: string,
    public telephone?: string,
    public email?: string,
    public champIntervention?: TypeLocalite,
    public region?: ILocalite,
    public departement?: ILocalite,
    public commune?: ILocalite,
    public type?: ITypeStructure,
    public typeStructureGererCode?: string,
    public userInfos?: UserDTO,
    public horaire?: string,
    public siteWeb?: string,
    public sigle?: string,
    public fax?: string,
    public longitude?: number,
    public latitude?: number,
    public contactNom?: string,
    public contactTelephone?: string,
    public contactEmail?: string,
    public photo?: string | null,
    public photoContentType?: string | null,
    public signature?: string | null,
    public signatureContentType?: string | null
  ) {}
}
