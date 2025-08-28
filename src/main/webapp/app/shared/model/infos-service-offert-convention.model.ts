import { IConvention } from '../../entities/convention/convention.model';
import { PaquetSoin, IPaquetSoin } from '../../entities/paquet-soin/paquet-soin.model';

export interface IInfosServiceOffertConvention {
  id?: number;
  code?: string;
  paquetSoin?: IPaquetSoin;
  paquetId?: number | null;
  tauxCouverture?: number | null;
  libelleService?: string | null;
  typeService?: string | null;
  libelle?: string;
  isChecked?: Boolean;
  convention?: IConvention | null;
}

export class InfosServiceOffertConvention implements IInfosServiceOffertConvention {
  constructor(
    public id?: number,
    public code?: string,
    public paquetId?: number | null,
    public taux?: number | null,
    public libelleService?: string | null,
    public typeService?: string | null,
    public libelle?: string,
    public paquetSoin?: IPaquetSoin,
    public isChecked?: Boolean,
    public convention?: IConvention | null
  ) {}
}
