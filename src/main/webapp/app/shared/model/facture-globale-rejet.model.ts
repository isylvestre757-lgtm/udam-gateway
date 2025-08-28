import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import * as dayjs from 'dayjs';

export interface IFactureGlobaleRejet {
  id?: number;
  commentaire?: string;
  dateRejet?: dayjs.Dayjs | null;
  factureGlobale?: IFactureGlobale;
  motifRejetFacture?: IMotifRejetFacture;
}

export class FactureGlobaleRejet implements IFactureGlobaleRejet {
  constructor(
    public id?: number,
    public commentaire?: string,
    public dateRejet?: dayjs.Dayjs | null,
    public factureGlobale?: IFactureGlobale,
    public motifRejetFacture?: IMotifRejetFacture
  ) {}
}
