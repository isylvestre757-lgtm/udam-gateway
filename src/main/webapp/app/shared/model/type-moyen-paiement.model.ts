export interface ITypeMoyenPaiement {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TypeMoyenPaiement implements ITypeMoyenPaiement {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
