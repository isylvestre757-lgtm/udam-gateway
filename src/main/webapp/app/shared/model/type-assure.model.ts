export interface ITypeAssure {
  id?: number | null;
  code?: string | null;
  libelle?: string | null;
  codeTypeStructure?: string | null;
}

export class TypeAssure implements ITypeAssure {
  constructor(public id?: number, public code?: string, public libelle?: string, public codeTypeStructure?: string) {}
}
