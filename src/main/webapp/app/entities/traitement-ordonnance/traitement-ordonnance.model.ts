import * as dayjs from 'dayjs';
import { ITraitement } from 'app/entities/traitement/traitement.model';
import { IOrdonnance } from 'app/entities/ordonnance/ordonnance.model';

export interface ITraitementOrdonnance {
  id?: number;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  traitement?: ITraitement | null;
  ordonnance?: IOrdonnance | null;
}

export class TraitementOrdonnance implements ITraitementOrdonnance {
  constructor(
    public id?: number,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public traitement?: ITraitement | null,
    public ordonnance?: IOrdonnance | null
  ) {}
}

export function getTraitementOrdonnanceIdentifier(traitementOrdonnance: ITraitementOrdonnance): number | undefined {
  return traitementOrdonnance.id;
}
