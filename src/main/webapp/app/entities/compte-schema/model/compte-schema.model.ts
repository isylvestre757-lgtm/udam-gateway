export interface ICompteSchema {
  id?: number;
  code?: string;
  libelle?: string;
}

export class CompteSchema implements ICompteSchema {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
