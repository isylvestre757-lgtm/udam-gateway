import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface ITypeBeneficiaireForfait {
  id?: number;
  forfaitId?: number;
  libelleForfait?: string | null;
  code?: string | null;
  montant?: number;
  taux?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  isChecked?: boolean | null;
}

export class TypeBeneficiaireForfait implements ITypeBeneficiaireForfait {
  constructor(
    public id?: number,
    public forfaitId?: number,
    public libelleForfait?: string | null,
    public code?: string | null,
    public montant?: number,
    public taux?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public typeBeneficiaire?: ITypeBeneficiaire | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getTypeBeneficiaireForfaitIdentifier(typeBeneficiaireForfait: ITypeBeneficiaireForfait): number | undefined {
  return typeBeneficiaireForfait.id;
}
