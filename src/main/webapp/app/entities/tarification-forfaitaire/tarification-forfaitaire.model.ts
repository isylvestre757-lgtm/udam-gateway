import * as dayjs from 'dayjs';

export interface ITarificationForfaitaire {
  id?: number;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
}

export class TarificationForfaitaire implements ITarificationForfaitaire {
  constructor(
    public id?: number,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null
  ) {}
}

export function getTarificationForfaitaireIdentifier(tarificationForfaitaire: ITarificationForfaitaire): number | undefined {
  return tarificationForfaitaire.id;
}
