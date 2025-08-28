import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IConvention } from '../convention/convention.model';

export interface IConventionForfait {
  id?: number;
  forfaitId?: number;
  libelleForfait?: string | null;
  code?: string | null;
  montant?: number;
  taux?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
  convention?: IConvention | null;
  isChecked?: boolean | null;
  idPs?: number;
  idTB?: number;
  paquetBenId?: number;
}

export class ConventionForfait implements IConventionForfait {
  constructor(
    public id?: number,
    public forfaitId?: number,
    public libelleForfait?: string | null,
    public code?: string | null,
    public montant?: number,
    public taux?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public convention?: IConvention | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getConventionForfaitIdentifier(conventionForfait: IConventionForfait): number | undefined {
  return conventionForfait.id;
}
