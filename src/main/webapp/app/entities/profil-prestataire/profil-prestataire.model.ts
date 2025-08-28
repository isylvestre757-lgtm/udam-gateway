import * as dayjs from 'dayjs';

export interface IProfilPrestataire {
  id?: number;
  libelle?: string | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
}

export class ProfilPrestataire implements IProfilPrestataire {
  constructor(
    public id?: number,
    public libelle?: string | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null
  ) {}
}

export function getProfilPrestataireIdentifier(profilPrestataire: IProfilPrestataire): number | undefined {
  return profilPrestataire.id;
}
