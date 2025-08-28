import { IPaquetSoin } from 'app/shared/model/paquet-soin.model';
import { IServiceOffert } from './service-offert.model';
import { ITypeService } from './type-service.model';

export interface IInfosPaquetSoinServiceOffert {
  id?: number;
  code?: string;
  libelle?: string;
  typeService?: ITypeService;
  isChecked?: Boolean;
  tauxCouverture?: number;
  dureePlafond?: number | null;
  plafondActe?: number | null;
  plafondParPeriode?: number | null;
  paquetSoin?: IPaquetSoin | null;
  serviceId?: number;
  serviceOffert?: IServiceOffert;
}

export class InfosPaquetSoinServiceOffert implements IInfosPaquetSoinServiceOffert {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public typeService?: ITypeService,
    public isChecked?: Boolean,
    public tauxCouverture?: number,
    public serviceOffert?: IServiceOffert,
    public dureePlafond?: number | null,
    public plafondActe?: number | null,
    public plafondParPeriode?: number | null,
    public serviceId?: number,
    public paquetSoin?: IPaquetSoin | null
  ) {}
}
