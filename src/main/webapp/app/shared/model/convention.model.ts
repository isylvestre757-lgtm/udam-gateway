import * as dayjs from 'dayjs';
import { IPrestataireSoin } from 'app/entities/prestataire-soin/prestataire-soin.model';
import { IProfilPrestataire } from 'app/entities/profil-prestataire/profil-prestataire.model';

export interface IConvention {
  id?: number;
  etat?: string | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  denomination?: string | null;
  structureId?: number | null;
  prestataireId?: number | null;
  libellePrestataire?: string | null;
  caution?: number | null;
  prestataireSoin?: IPrestataireSoin | null;
  profilPrestataire?: IProfilPrestataire | null;
}

export class Convention implements IConvention {
  constructor(
    public id?: number,
    public etat?: string | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public denomination?: string | null,
    public structureId?: number | null,
    public prestataireId?: number | null,
    public libellePrestataire?: string | null,
    public caution?: number | null,
    public prestataireSoin?: IPrestataireSoin | null,
    public profilPrestataire?: IProfilPrestataire | null
  ) {}
}

export function getConventionIdentifier(convention: IConvention): number | undefined {
  return convention.id;
}
