import * as dayjs from 'dayjs';

export interface IOption {
  id?: number;
  libelle?: string | null;
  delaiObservation?: number | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
}

export class Option implements IOption {
  constructor(
    public id?: number,
    public libelle?: string | null,
    public delaiObservation?: number | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null
  ) {}
}

export function getOptionIdentifier(option: IOption): number | undefined {
  return option.id;
}
