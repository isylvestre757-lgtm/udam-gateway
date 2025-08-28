import { IForfait } from './forfait.model';
import { IMedicament } from '../../shared/model/medicament.model';

export interface IForfaitMedicament {
  id?: number;
  medicamentId?: number;
  libellemedicament?: string;
  formeMedicament?: string;
  code?: string;
  tauxCouverture?: number;
  Forfait?: IForfait | null;
  Medicament?: IMedicament | null;
  isChecked?: boolean | null;
}

export class ForfaitMedicament implements IForfaitMedicament {
  constructor(
    public id?: number,
    public medicamentId?: number,
    public libellemedicament?: string,
    public formeMedicament?: string,
    public code?: string,
    public tauxCouverture?: number,
    public Forfait?: IForfait | null,
    public Medicament?: IMedicament | null,
    public isChecked?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getForfaitMedicamentIdentifier(ForfaitMedicament: IForfaitMedicament): number | undefined {
  return ForfaitMedicament.id;
}
