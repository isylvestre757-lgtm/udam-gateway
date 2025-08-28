import { IConvention } from 'app/entities/convention/convention.model';

export interface IInfosConventionForfait {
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
  convention?: IConvention | null;
}

export class InfosConventionForfait implements IInfosConventionForfait {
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
    public convention?: IConvention | null
  ) {}
}
