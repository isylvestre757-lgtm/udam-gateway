export interface ICategorieCompte {
  id?: number;
  code?: string;
  libelle?: string;
}

export class CategorieCompte implements ICategorieCompte {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
