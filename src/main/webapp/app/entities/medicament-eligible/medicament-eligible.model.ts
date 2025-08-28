import { IMedicament } from 'app/shared/model/medicament.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IMedicamentEligible {
  id?: number;
  medicamentId?: number;
  medicament?: IMedicament;
  typeAssureurId?: number;
  gestionnaireId?: number;
  eligible?: boolean;
}

export class MedicamentEligible implements IMedicamentEligible {
  constructor(
    public id?: number,
    public medicamentId?: number,
    public typeAssureurId?: number,
    public gestionnaireId?: number,
    public medicament?: IMedicament,
    public eligible?: boolean
  ) {}
}

export function getMedicamentEligibleIdentifier(medicamentEligible: IMedicamentEligible): number | undefined {
  return medicamentEligible.id;
}
