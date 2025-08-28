import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import * as dayjs from 'dayjs';
import { IMotifRejetBenef } from './motif-rejet-benef.model';

export interface IBeneficiaireRejet {
  id?: number;
  commentaire?: string;
  beneficiaire?: IBeneficiaire | null;
  motifRejetbenef?: IMotifRejetBenef;
}

export class BeneficiaireRejet implements IBeneficiaireRejet {
  constructor(
    public id?: number,
    public commentaire?: string,
    public beneficiaire?: IBeneficiaire,
    public motifRejetbenef?: IMotifRejetBenef
  ) {}
}
