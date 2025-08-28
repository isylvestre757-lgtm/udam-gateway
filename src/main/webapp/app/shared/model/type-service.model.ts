export interface ITypeService {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TypeService implements ITypeService {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
