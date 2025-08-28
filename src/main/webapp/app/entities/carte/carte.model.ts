import * as dayjs from 'dayjs';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface ICarte {
  id?: number;
  statut?: string | null;
  dateCreation?: dayjs.Dayjs | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  beneficiaire?: IBeneficiaire | null;
}

export class Carte implements ICarte {
  constructor(
    public id?: number,
    public statut?: string | null,
    public dateCreation?: dayjs.Dayjs | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public beneficiaire?: IBeneficiaire | null
  ) {}
}

export function getCarteIdentifier(carte: ICarte): number | undefined {
  return carte.id;
}
