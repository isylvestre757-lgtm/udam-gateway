import * as dayjs from 'dayjs';
import { IGroupe } from 'app/entities/groupe/groupe.model';

export interface IRelation {
  id?: number;
  code?: string | null;
  libelle?: string | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  typeGroupe?: IGroupe | null;
}

export class Relation implements IRelation {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public typeGroupe?: IGroupe | null
  ) {}
}

export function getRelationIdentifier(relation: IRelation): number | undefined {
  return relation.id;
}
