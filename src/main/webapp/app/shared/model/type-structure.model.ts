import { ICategorie } from './categorie.model';

export interface ITypeStructure {
  id?: number;
  code?: string;
  libelle?: string;
  categorie?: ICategorie;
}

export class TypeStructure implements ITypeStructure {
  constructor(public id?: number, public code?: string, public libelle?: string, public categorie?: ICategorie) {}
}
