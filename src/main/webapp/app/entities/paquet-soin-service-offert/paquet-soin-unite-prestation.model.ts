import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { IUnitePrestation } from '../../shared/model/unite-prestation.model';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';
import { IPrestation } from '../forfait/prestation.model';

export interface IPaquetSoinUnitePrestation {
  id?: number;
  uniteId?: number;
  libelleUnite?: string;
  code?: string;
  tauxCouverture?: number;
  dureePlafond?: number | null;
  plafondActe?: number | null;
  plafondParPeriode?: number | null;
  paquetSoin?: IPaquetSoin | null;
  unitePrestation?: IUnitePrestation | null;
  prestations?: IPrestation[];
  isChecked?: boolean | null;
  showPrestation?: boolean;
}

export class PaquetSoinUnitePrestation implements IPaquetSoinUnitePrestation {
  constructor(
    public id?: number,
    public uniteId?: number,
    public libelleUnite?: string,
    public code?: string,
    public tauxCouverture?: number,
    public dureePlafond?: number | null,
    public plafondActe?: number | null,
    public plafondParPeriode?: number | null,
    public paquetSoin?: IPaquetSoin | null,
    public unitePrestation?: IUnitePrestation | null,
    public prestations?: IPrestation[],
    public isChecked?: boolean | null,
    public showPrestation?: boolean
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getPaquetSoinUnitePrestationIdentifier(paquetSoinUnitePrestation: IPaquetSoinUnitePrestation): number | undefined {
  return paquetSoinUnitePrestation.id;
}
