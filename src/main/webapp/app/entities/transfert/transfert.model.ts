import * as dayjs from 'dayjs';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { IGroupe } from 'app/entities/groupe/groupe.model';

export interface ITransfert {
  id?: number;
  motif?: string | null;
  statut?: string | null;
  dateTransfert?: dayjs.Dayjs | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  dateUpdate?: dayjs.Dayjs | null;
  beneficiaire?: IBeneficiaire | null;
  groupe?: IGroupe | null;
}

export class Transfert implements ITransfert {
  constructor(
    public id?: number,
    public motif?: string | null,
    public statut?: string | null,
    public dateTransfert?: dayjs.Dayjs | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public beneficiaire?: IBeneficiaire | null,
    public groupe?: IGroupe | null
  ) {}
}

export function getTransfertIdentifier(transfert: ITransfert): number | undefined {
  return transfert.id;
}
