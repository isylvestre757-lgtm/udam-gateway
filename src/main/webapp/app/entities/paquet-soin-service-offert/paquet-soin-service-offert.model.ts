import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { IServiceOffert } from '../../shared/model/service-offert.model';

export interface IPaquetSoinServiceOffert {
  id?: number;
  serviceId?: number;
  libelleService?: string;
  typeService?: string;
  code?: string;
  tauxCouverture?: number;
  dureePlafond?: number | null;
  plafondActe?: number | null;
  plafondParPeriode?: number | null;
  paquetSoin?: IPaquetSoin | null;
  serviceOffert?: IServiceOffert | null;
  isChecked?: boolean | null;
}

export class PaquetSoinServiceOffert implements IPaquetSoinServiceOffert {
  constructor(
    public id?: number,
    public serviceId?: number,
    public libelleService?: string,
    public typeService?: string,
    public code?: string,
    public tauxCouverture?: number,
    public dureePlafond?: number | null,
    public plafondActe?: number | null,
    public plafondParPeriode?: number | null,
    public paquetSoin?: IPaquetSoin | null,
    public serviceOffert?: IServiceOffert | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getPaquetSoinServiceOffertIdentifier(paquetSoinServiceOffert: IPaquetSoinServiceOffert): number | undefined {
  return paquetSoinServiceOffert.id;
}
