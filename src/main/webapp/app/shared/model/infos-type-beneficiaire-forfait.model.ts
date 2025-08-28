import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface IInfosTypeBeneficiaireForfait {
  id?: number;
  code?: string;
  libelle?: string;
  etat?: boolean;
  montant?: number;
  statut?: number;
  taux?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
  isChecked?: Boolean;
  typeBeneficiaire?: ITypeBeneficiaire | null;
}

export class InfosTypeBeneficiaireForfait implements IInfosTypeBeneficiaireForfait {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public etat?: boolean,
    public montant?: number,
    public statut?: number,
    public taux?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public isChecked?: Boolean,
    public typeBeneficiaire?: ITypeBeneficiaire | null
  ) {}
}
