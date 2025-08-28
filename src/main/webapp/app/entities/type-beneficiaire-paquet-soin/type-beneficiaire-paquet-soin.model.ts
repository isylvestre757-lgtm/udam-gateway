import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface ITypeBeneficiairePaquetSoin {
  id?: number;
  paquetId?: number;
  libellePaquet?: string | null;
  code?: string | null;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  isChecked?: boolean | null;
}

export class TypeBeneficiairePaquetSoin implements ITypeBeneficiairePaquetSoin {
  constructor(
    public id?: number,
    public paquetId?: number,
    public libellePaquet?: string | null,
    public code?: string | null,
    public typeBeneficiaire?: ITypeBeneficiaire | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getTypeBeneficiairePaquetSoinIdentifier(typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin): number | undefined {
  return typeBeneficiairePaquetSoin.id;
}
