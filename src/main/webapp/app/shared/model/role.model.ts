export interface IRole {
  id?: number;
  code?: string;
  libelle?: string;
  description?: string;
}

export class Role implements IRole {
  constructor(public id?: number, public code?: string, public libelle?: string, public description?: string) {}
}
