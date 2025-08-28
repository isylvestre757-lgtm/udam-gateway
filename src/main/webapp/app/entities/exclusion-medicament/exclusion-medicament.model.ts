import { IMedicament } from 'app/shared/model/medicament.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IExclusionMedicament {
  id?: number;
  medicament?: IMedicament;
  typeAssureur?: ITypeStructure;
  gestionnaire?: IStructure;
}

export class ExclusionMedicament implements IExclusionMedicament {
  constructor(
    public id?: number,
    public medicament?: IMedicament,
    public typeAssureur?: ITypeStructure,
    public gestionnaire?: IStructure
  ) {}
}
