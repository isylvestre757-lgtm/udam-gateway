import { IPrestation } from 'app/entities/forfait/prestation.model';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';

export interface IUniteprestationPrestation {
  id?: number;
  libelle?: string;
  code?: string;
  uniteprestation?: IUnitePrestation;
  prestation?: IPrestation;
  isChecked?: boolean | null;
}

export class UniteprestationPrestation implements IUniteprestationPrestation {
  constructor(
    public id?: number,
    public uniteprestation?: IUnitePrestation,
    public libelle?: string,
    public code?: string,

    public prestation?: IPrestation,
    public isChecked?: boolean | null
  ) {}
}
