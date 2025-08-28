import * as dayjs from 'dayjs';
import { ITypeCotisation } from '../type-cotisation/type-cotisation.model';

export interface IIntervalle {
  id?: number;
  libelle?: string | null;
  nbrMembreMin?: number | null;
  nbrMembreMax?: number | null;
  prixUnitraire?: number | null;
  structureId?: number | null;
  typeCotisation?: ITypeCotisation;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
}

export class Intervalle implements IIntervalle {
  constructor(
    public id?: number,
    public libelle?: string | null,
    public nbrMembreMin?: number | null,
    public nbrMembreMax?: number | null,
    public prixUnitraire?: number | null,
    public structureId?: number | null,
    public typeCotisation?: ITypeCotisation,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null
  ) {}
}

export function getIntervalleIdentifier(intervalle: IIntervalle): number | undefined {
  return intervalle.id;
}
