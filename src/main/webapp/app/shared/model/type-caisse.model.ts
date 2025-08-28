export interface ITypeCaisse {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TypeCaisse implements ITypeCaisse {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
