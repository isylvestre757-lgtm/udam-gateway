import { IForfait } from './forfait.model';
import { IPrestation } from './prestation.model';

export interface IForfaitPrestation {
  id?: number;
  prestationId?: number;
  libelle?: string;
  formePrestation?: string;
  code?: string;
  tauxCouverture?: number;
  Forfait?: IForfait | null;
  Prestation?: IPrestation | null;
  isChecked?: boolean | null;
}

export class ForfaitPrestation implements IForfaitPrestation {
  constructor(
    public id?: number,
    public prestationId?: number,
    public libelle?: string,
    public formePrestation?: string,
    public code?: string,
    public tauxCouverture?: number,
    public Forfait?: IForfait | null,
    public Prestation?: IPrestation | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getForfaitPrestationIdentifier(ForfaitPrestation: IForfaitPrestation): number | undefined {
  return ForfaitPrestation.id;
}
