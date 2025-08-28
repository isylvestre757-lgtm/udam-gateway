import * as dayjs from 'dayjs';
import { IIntervalle } from 'app/entities/intervalle/intervalle.model';
import { IOption } from 'app/entities/option/option.model';

export interface ITypeCotisation {
  id?: number;
  code?: string | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  intervalle?: IIntervalle | null;
  option?: IOption | null;
}

export class TypeCotisation implements ITypeCotisation {
  constructor(
    public id?: number,
    public code?: string | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public intervalle?: IIntervalle | null,
    public option?: IOption | null
  ) {}
}

export function getTypeCotisationIdentifier(typeCotisation: ITypeCotisation): number | undefined {
  return typeCotisation.id;
}
