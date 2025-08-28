import * as dayjs from 'dayjs';
import { IPharmacie } from 'app/entities/pharmacie/pharmacie.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface IBonPharmacie {
  id?: number;
  numeroBon?: string | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  pharmacie?: IPharmacie | null;
  beneficiaire?: IBeneficiaire | null;
}

export class BonPharmacie implements IBonPharmacie {
  constructor(
    public id?: number,
    public numeroBon?: string | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public pharmacie?: IPharmacie | null,
    public beneficiaire?: IBeneficiaire | null
  ) {}
}

export function getBonPharmacieIdentifier(bonPharmacie: IBonPharmacie): number | undefined {
  return bonPharmacie.id;
}
