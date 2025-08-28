export interface ITypeClient {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TypeClient implements ITypeClient {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
