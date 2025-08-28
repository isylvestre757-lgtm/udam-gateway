import * as dayjs from 'dayjs';

export interface ITypeGroupe {
  id?: number;
  code?: string | null;
  libelle?: string | null;
  droitAdhesion?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  structureId?: number | null;
}

export class TypeGroupe implements ITypeGroupe {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public droitAdhesion?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public structureId?: number | null
  ) {}
}

export function getTypeGroupeIdentifier(typeGroupe: ITypeGroupe): number | undefined {
  return typeGroupe.id;
}
