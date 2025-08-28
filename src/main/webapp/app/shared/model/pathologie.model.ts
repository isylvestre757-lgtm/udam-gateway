export interface IPathologie {
  id?: number;
  code?: string;
  libelle?: string;
}

export class Pathologie implements IPathologie {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
