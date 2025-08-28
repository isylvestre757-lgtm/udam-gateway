export interface ICategorieDepense {
  id?: number;
  code?: string;
  libelle?: string;
}

export class CategorieDepense implements ICategorieDepense {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
