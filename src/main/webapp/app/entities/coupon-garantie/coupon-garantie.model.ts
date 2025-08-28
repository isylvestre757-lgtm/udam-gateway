import * as dayjs from 'dayjs';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface ICouponGarantie {
  id?: number;
  libelle?: string | null;
  description?: string | null;
  dateDebut?: dayjs.Dayjs | null;
  dateFin?: dayjs.Dayjs | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  beneficiaire?: IBeneficiaire | null;
}

export class CouponGarantie implements ICouponGarantie {
  constructor(
    public id?: number,
    public libelle?: string | null,
    public description?: string | null,
    public dateDebut?: dayjs.Dayjs | null,
    public dateFin?: dayjs.Dayjs | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public beneficiaire?: IBeneficiaire | null
  ) {}
}

export function getCouponGarantieIdentifier(couponGarantie: ICouponGarantie): number | undefined {
  return couponGarantie.id;
}
