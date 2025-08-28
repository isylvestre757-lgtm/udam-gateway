import * as dayjs from 'dayjs';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';

export interface IAdhesion {
  id?: number | null;
  typeAdhesion?: string | null;
  dateAdhesion?: dayjs.Dayjs | null;
  montantAdhesion?: number | null;
  estPaye?: boolean | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  groupe?: IGroupe | null;
  cotisation?: ICotisation | null;
}

export class Adhesion implements IAdhesion {
  constructor(
    public id?: number,
    public typeAdhesion?: string | null,
    public dateAdhesion?: dayjs.Dayjs | null,
    public montantAdhesion?: number | null,
    public estPaye?: boolean | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public groupe?: IGroupe | null,
    public cotisation?: ICotisation | null
  ) {
    this.estPaye = this.estPaye ?? false;
  }
}

export function getAdhesionIdentifier(adhesion: IAdhesion): number | undefined | null {
  return adhesion.id;
}
