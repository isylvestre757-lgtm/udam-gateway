export interface ITypeCompte {
  id?: number;
  code?: string;
  libelle?: string;
  niveau?: number;
}

export class TypeCompte implements ITypeCompte {
  constructor(public id?: number, public code?: string, public libelle?: string, public niveau?: number) {}
}
