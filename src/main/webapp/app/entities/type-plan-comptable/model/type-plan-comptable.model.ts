export interface ITypePlanComptable {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TypePlanComptable implements ITypePlanComptable {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
