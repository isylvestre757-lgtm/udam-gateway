import { ITypePlanComptable } from '../type-plan-comptable/model/type-plan-comptable.model';

export interface IRegimeTypePlanComptable {
  id?: number;
  gestionnaireId?: number;
  typeStructureId?: number;
  typePlanComptable?: ITypePlanComptable;
}

export class RegimeTypePlanComptable implements IRegimeTypePlanComptable {
  constructor(
    public id?: number,
    gestionnaireId?: number,
    public typeStructureId?: number,
    public typePlanComptable?: ITypePlanComptable
  ) {}
}
