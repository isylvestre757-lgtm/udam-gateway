import * as dayjs from 'dayjs';

export interface IPharmacie {
  id?: number;
  denomination?: string | null;
  adresse?: string | null;
  telephone?: string | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
}

export class Pharmacie implements IPharmacie {
  constructor(
    public id?: number,
    public denomination?: string | null,
    public adresse?: string | null,
    public telephone?: string | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null
  ) {}
}

export function getPharmacieIdentifier(pharmacie: IPharmacie): number | undefined {
  return pharmacie.id;
}
