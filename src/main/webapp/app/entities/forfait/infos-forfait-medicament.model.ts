import { IMedicament } from 'app/shared/model/medicament.model';
import { IForfait } from './forfait.model';
export interface IInfosForfaitMedicament {
  id?: number;
  forfait?: IForfait | null;
  medicament?: IMedicament | null;
  nomCommercial?: string | null;
  dci?: string | null;
  dosage?: string | null;
  formePharmaceutique?: string | null;
  presentation?: string | null;
  prixPublic?: string | null;
  laboratoire?: string | null;
  numAutorisation?: string | null;
  isChecked?: Boolean;
}

export class InfosForfaitMedicament implements IInfosForfaitMedicament {
  constructor(
    public id?: number,
    public forfait?: IForfait,
    public medicamentId?: number,
    public taux?: number,
    public nomCommercial?: string | null,
    public dci?: string | null,
    public dosage?: string | null,
    public formePharmaceutique?: string | null,
    public presentation?: string | null,
    public prixPublic?: string | null,
    public laboratoire?: string | null,
    public numAutorisation?: string | null,
    public isChecked?: Boolean
  ) {}
}
export function getInfosForfaitMedicament(infosForfaitMedicament: IInfosForfaitMedicament): number | undefined {
  return infosForfaitMedicament.id;
}
