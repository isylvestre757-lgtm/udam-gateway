import * as dayjs from 'dayjs';
import { IProfilPrestataire } from 'app/entities/profil-prestataire/profil-prestataire.model';

export interface IPrestataireSoin {
  id?: number;
  nom?: string | null;
  prenom?: string | null;
  email?: string | null;
  telephone?: string | null;
  adresse?: string | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  profilPrestatire?: IProfilPrestataire | null;
}

export class PrestataireSoin implements IPrestataireSoin {
  constructor(
    public id?: number,
    public nom?: string | null,
    public prenom?: string | null,
    public email?: string | null,
    public telephone?: string | null,
    public adresse?: string | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public profilPrestatire?: IProfilPrestataire | null
  ) {}
}

export function getPrestataireSoinIdentifier(prestataireSoin: IPrestataireSoin): number | undefined {
  return prestataireSoin.id;
}
