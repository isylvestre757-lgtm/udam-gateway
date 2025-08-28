import { ILocalite } from 'app/shared/model/localite.model';

export interface IEtablissementBancaire {
  id?: number;
  sigle?: string;
  libelle?: string;
  adresse?: string;
  telephone?: string;
  region?: ILocalite;
  departement?: ILocalite;
  commune?: ILocalite;
}

export class EtablissementBancaire implements IEtablissementBancaire {
  constructor(
    public id?: number,
    public sigle?: string,
    public libelle?: string,
    public adresse?: string,
    public telephone?: string,
    public region?: ILocalite,
    public departement?: ILocalite,
    public commune?: ILocalite
  ) {}
}
