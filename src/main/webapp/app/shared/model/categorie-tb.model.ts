export interface ICategorieTB {
  id?: number;
  code?: string;
  libelle?: string;
}

export class CategorieTB implements ICategorieTB {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}

export function getCategorieTBIdentifier(categorieTB: ICategorieTB): number | undefined {
  return categorieTB.id;
}
