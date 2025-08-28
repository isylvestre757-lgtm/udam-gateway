import { IPrestation } from 'app/entities/forfait/prestation.model';

export interface IUnitePrestation {
  id?: number;
  code?: string;
  unite?: string;
  isChecked?: boolean;
  prestations?: IPrestation[];
}

export class UnitePrestation implements IUnitePrestation {
  constructor(
    public id?: number,
    public code?: string,
    public unite?: string,
    public isChecked?: boolean,
    public prestations?: IPrestation[]
  ) {}
}
