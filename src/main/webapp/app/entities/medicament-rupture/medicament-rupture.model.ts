import { IMedicament } from 'app/shared/model/medicament.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IMedicamentRupture {
  id?: number;
  medicament?: IMedicament;
  typeAssureur?: ITypeStructure;
  gestionnaire?: IStructure;
}

export class MedicamentRupture implements IMedicamentRupture {
  constructor(
    public id?: number,
    public medicament?: IMedicament,
    public typeAssureur?: ITypeStructure,
    public gestionnaire?: IStructure
  ) {}
}
