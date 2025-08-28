import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface IInfosTypeBeneficiairePaquetSoin {
  id?: number;
  code?: string;
  libelle?: string;
  isChecked?: boolean;
  typeBeneficiaire?: ITypeBeneficiaire | null;
}

export class InfosTypeBeneficiairePaquetSoin implements IInfosTypeBeneficiairePaquetSoin {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public isChecked?: boolean,
    public typeBeneficiaire?: ITypeBeneficiaire | null
  ) {}
}
