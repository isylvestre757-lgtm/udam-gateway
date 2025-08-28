import { IPaquetSoin } from 'app/shared/model/paquet-soin.model';
import { IUnitePrestation } from './unite-prestation.model';

export interface IInfosPaquetSoinUnitePrestation {
  id?: number;
  code?: string;
  unite?: string;
  isChecked?: Boolean;
  tauxCouverture?: number;
  dureePlafond?: number | null;
  plafondActe?: number | null;
  plafondParPeriode?: number | null;
  paquetSoin?: IPaquetSoin | null;
  uniteId?: number;
  unitePrestation?: IUnitePrestation;
}

export class InfosPaquetSoinUnitePrestation implements IInfosPaquetSoinUnitePrestation {
  constructor(
    public id?: number,
    public code?: string,
    public unite?: string,
    public isChecked?: Boolean,
    public tauxCouverture?: number,
    public unitePrestation?: IUnitePrestation,
    public dureePlafond?: number | null,
    public plafondActe?: number | null,
    public plafondParPeriode?: number | null,
    public uniteId?: number,
    public paquetSoin?: IPaquetSoin | null
  ) {}
}
