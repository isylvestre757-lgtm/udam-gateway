import * as dayjs from 'dayjs';
import { ITypeTraitement } from 'app/entities/type-traitement/type-traitement.model';

export interface ITraitement {
  id?: number;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  typeTraitement?: ITypeTraitement | null;
}

export class Traitement implements ITraitement {
  constructor(
    public id?: number,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public typeTraitement?: ITypeTraitement | null
  ) {}
}

export function getTraitementIdentifier(traitement: ITraitement): number | undefined {
  return traitement.id;
}
