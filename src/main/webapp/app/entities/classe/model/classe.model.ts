import { ITypePlanComptable } from 'app/entities/type-plan-comptable/model/type-plan-comptable.model';

export interface IClasse {
  id?: number;
  code?: string;
  libelle?: string;
  typePlanComptable?: ITypePlanComptable;
}

export class Classe implements IClasse {
  constructor(public id?: number, public code?: string, public libelle?: string, public typePlanComptable?: ITypePlanComptable) {}
}
