import * as dayjs from 'dayjs';

export interface IVisite {
  id?: number;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
}

export class Visite implements IVisite {
  constructor(
    public id?: number,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null
  ) {}
}

export function getVisiteIdentifier(visite: IVisite): number | undefined {
  return visite.id;
}
