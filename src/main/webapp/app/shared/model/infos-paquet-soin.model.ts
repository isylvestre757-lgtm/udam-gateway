import { IPaquetSoinUnitePrestation } from 'app/entities/paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { IInfosPaquetSoinUnitePrestation } from 'app/shared/model/infos-paquet-soin-unite-prestation.model';

export interface IInfosPaquetSoin {
  id?: number;
  code?: string;
  libelle?: string;
  taux?: number;
  typeStructureId?: number;
  structureId?: number;
  userInsertId?: number;
  userUpdateId?: number;
  unitePrestationsChoisis?: IPaquetSoinUnitePrestation[];
  infosPaquetSoinUnitePrestation?: IInfosPaquetSoinUnitePrestation[];
}

export class InfosPaquetSoin implements IInfosPaquetSoin {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public typeStructureId?: number,
    public taux?: number,
    public structureId?: number,
    public userInsertId?: number,
    public userUpdateId?: number,
    public unitePrestationsChoisis?: IPaquetSoinUnitePrestation[],
    public infosPaquetSoinUnitePrestation?: IInfosPaquetSoinUnitePrestation[]
  ) {}
}
